"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { skillCategories, type SkillData, type SkillCategory } from "@/data/portfolio";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function orbitalPos(index: number, total: number, radius: number, baseDeg: number) {
  const deg = (index / total) * 360 + baseDeg;
  const rad = (deg * Math.PI) / 180;
  return { x: radius * Math.cos(rad), y: radius * Math.sin(rad) };
}

const SIZE        = 560;
const CAT_RADIUS  = 195;
const SKILL_RADIUS = 190;
const NODE        = 48;
const CARD_W      = 200;
const CARD_H      = 118;

/** Position the detail card near the pill, nudged to stay within the canvas. */
function cardOffset(px: number, py: number) {
  // Horizontally: centre the card on the pill, clamp inside canvas
  const cx = Math.max(-(SIZE / 2 - CARD_W / 2 - 8), Math.min(SIZE / 2 - CARD_W / 2 - 8, px));
  // Vertically: above the pill if it's in the bottom half, else below
  const rawTop = py >= 0 ? py - CARD_H - 14 : py + 28;
  const cy = Math.max(-(SIZE / 2 - CARD_H - 8), Math.min(SIZE / 2 - CARD_H - 8, rawTop));
  return { cx, cy };
}

// ─── Component ───────────────────────────────────────────────────────────────

export function OrbitalSkills() {
  const [selected, setSelected] = useState<string | null>(null);
  const [catDeg, setCatDeg]     = useState(-90);
  const [skillDeg, setSkillDeg] = useState(-90);
  const [hovered, setHovered]   = useState<string | null>(null);
  const [activeSkill, setActiveSkill] = useState<SkillData | null>(null);

  const catTimer   = useRef<ReturnType<typeof setInterval> | null>(null);
  const skillTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const selectedCat = skillCategories.find((c) => c.id === selected) ?? null;

  // ── Rotations ──────────────────────────────────────────────────────────────

  // Category ring — runs only when no category is selected
  useEffect(() => {
    if (selected) return;
    catTimer.current = setInterval(() => setCatDeg((d) => (d + 0.18) % 360), 50);
    return () => { if (catTimer.current) clearInterval(catTimer.current); };
  }, [selected]);

  // Skill ring — runs when a category is selected AND no skill card is open
  useEffect(() => {
    if (!selected || activeSkill) {
      if (skillTimer.current) clearInterval(skillTimer.current);
      return;
    }
    skillTimer.current = setInterval(() => setSkillDeg((d) => (d + 0.25) % 360), 50);
    return () => { if (skillTimer.current) clearInterval(skillTimer.current); };
  }, [selected, activeSkill]);

  // Reset skill angle when a new category is opened
  useEffect(() => { if (selected) setSkillDeg(-90); }, [selected]);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleSelectCat = useCallback((id: string) => {
    setSelected(id);
    setHovered(null);
    setActiveSkill(null);
  }, []);

  const handleBack = useCallback(() => {
    setSelected(null);
    setActiveSkill(null);
  }, []);

  const handleSkillClick = useCallback((skill: SkillData) => {
    setActiveSkill((prev) => (prev?.name === skill.name ? null : skill));
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────────

  // Pre-compute active skill pill position (stable because rotation is paused)
  const activeSkillPos = (() => {
    if (!activeSkill || !selectedCat) return null;
    const idx = selectedCat.skills.findIndex((s) => s.name === activeSkill.name);
    if (idx < 0) return null;
    return orbitalPos(idx, selectedCat.skills.length, SKILL_RADIUS, skillDeg);
  })();

  return (
    <div
      className="relative mx-auto select-none overflow-visible"
      style={{ width: SIZE, height: SIZE, maxWidth: "100vw" }}
    >
      {/* ── SVG: tracks + connector lines ──────────────────────────────────── */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox={`${-SIZE / 2} ${-SIZE / 2} ${SIZE} ${SIZE}`}
        overflow="visible"
      >
        {/* Category orbit ring */}
        <circle cx={0} cy={0} r={CAT_RADIUS} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
        <circle cx={0} cy={0} r={CAT_RADIUS - 18} fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth={1} strokeDasharray="3 9" />

        {/* Skill orbit ring */}
        {selectedCat && (
          <circle
            cx={0} cy={0} r={SKILL_RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={1}
            strokeDasharray="5 9"
          />
        )}

        {/* Category connector lines */}
        {!selected && skillCategories.map((cat, i) => {
          const p = orbitalPos(i, skillCategories.length, CAT_RADIUS, catDeg);
          const isHov = hovered === cat.id;
          return (
            <line key={cat.id}
              x1={0} y1={0} x2={p.x} y2={p.y}
              stroke={cat.color}
              strokeWidth={isHov ? 1 : 0.5}
              strokeOpacity={isHov ? 0.35 : 0.1}
              strokeDasharray={isHov ? "none" : "3 7"}
            />
          );
        })}

        {/* Skill connector lines */}
        {selectedCat && selectedCat.skills.map((skill, i) => {
          const p = orbitalPos(i, selectedCat.skills.length, SKILL_RADIUS, skillDeg);
          const isActive = activeSkill?.name === skill.name;
          return (
            <line key={skill.name}
              x1={0} y1={0} x2={p.x} y2={p.y}
              stroke="rgba(255,255,255,1)"
              strokeWidth={isActive ? 1 : 0.4}
              strokeOpacity={isActive ? 0.3 : 0.1}
              strokeDasharray={isActive ? "none" : "3 7"}
            />
          );
        })}
      </svg>

      {/* ── Center nucleus ──────────────────────────────────────────────────── */}
      {/*
        Positioned with left/top + margin so framer-motion's transform (scale)
        doesn't conflict with a CSS translate. Same pattern used for all nodes.
      */}
      <AnimatePresence mode="wait">
        {!selected ? (
          <motion.div
            key="nucleus-default"
            className="absolute flex items-center justify-center z-20"
            style={{ left: "50%", top: "50%", marginLeft: -20, marginTop: -20, width: 40, height: 40 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="absolute w-10 h-10 rounded-full bg-indigo-500/20 animate-ping" />
            <span className="absolute w-14 h-14 rounded-full bg-purple-500/10 animate-ping" style={{ animationDelay: "0.6s" }} />
            <div className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 shadow-lg shadow-indigo-500/50" />
          </motion.div>
        ) : (
          <motion.button
            key={`nucleus-${selected}`}
            className="absolute flex flex-col items-center justify-center z-20 rounded-full border-2 cursor-pointer"
            style={{
              left: "50%", top: "50%",
              marginLeft: -48, marginTop: -48,
              width: 96, height: 96,
              borderColor: selectedCat!.color,
              background: `radial-gradient(circle at 40% 35%, ${selectedCat!.color}30, ${selectedCat!.color}0d)`,
              boxShadow: `0 0 36px ${selectedCat!.color}55, 0 0 10px ${selectedCat!.color}33`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.35, type: "spring", bounce: 0.3 }}
            onClick={handleBack}
            title="Back to categories"
          >
            {selectedCat && (() => {
              const Icon = selectedCat.Icon;
              return (
                <>
                  <Icon size={22} color={selectedCat.color} />
                  <span className="text-[12px] font-bold text-center leading-tight mt-1 px-2" style={{ color: selectedCat.color }}>
                    {selectedCat.label}
                  </span>
                  <X size={9} color={selectedCat.color} className="absolute top-2 right-2 opacity-40" />
                </>
              );
            })()}
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Category nodes ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {!selected && skillCategories.map((cat, i) => {
          const { x, y } = orbitalPos(i, skillCategories.length, CAT_RADIUS, catDeg);
          const isHov = hovered === cat.id;
          return (
            <motion.button
              key={cat.id}
              className="absolute flex flex-col items-center cursor-pointer"
              style={{
                left: "50%", top: "50%",
                marginLeft: x - NODE / 2,
                marginTop:  y - NODE / 2,
                width: NODE,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              onMouseEnter={() => setHovered(cat.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleSelectCat(cat.id)}
            >
              <div
                className="rounded-full flex items-center justify-center border-2 transition-all duration-200"
                style={{
                  width: NODE, height: NODE,
                  borderColor: isHov ? cat.color : `${cat.color}55`,
                  background:  isHov ? `${cat.color}22` : "rgba(2,6,23,0.88)",
                  boxShadow:   isHov ? `0 0 22px ${cat.color}70, 0 0 6px ${cat.color}44` : `0 0 8px ${cat.color}22`,
                  transform:   isHov ? "scale(1.18)" : "scale(1)",
                }}
              >
                <cat.Icon size={18} color={isHov ? cat.color : `${cat.color}99`} />
              </div>
              <span
                className="absolute whitespace-nowrap text-[12px] font-semibold tracking-wide transition-colors duration-200 pointer-events-none"
                style={{ top: NODE + 5, color: isHov ? cat.color : "rgba(255,255,255,0.4)" }}
              >
                {cat.label}
              </span>
            </motion.button>
          );
        })}
      </AnimatePresence>

      {/* ── Skill pills ─────────────────────────────────────────────────────── */}
      {/*
        Pattern: non-motion wrapper div handles CSS positioning (CSS transform
        is safe here because framer-motion doesn't touch non-motion elements).
        Inner motion.button handles scale/opacity — no transform conflict.
      */}
      <AnimatePresence>
        {selectedCat && (
          <motion.div
            key={`skills-${selected}`}
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {selectedCat.skills.map((skill, i) => {
              const { x, y } = orbitalPos(i, selectedCat.skills.length, SKILL_RADIUS, skillDeg);
              const isActive  = activeSkill?.name === skill.name;
              const isDimmed  = activeSkill !== null && !isActive;

              return (
                // Positioning wrapper — plain div, CSS transform, no framer conflict
                <div
                  key={skill.name}
                  className="absolute"
                  style={{
                    left: "50%",
                    top: "50%",
                    // CSS translate: centers the pill on its orbit point
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    pointerEvents: "auto",
                    zIndex: isActive ? 30 : 10,
                  }}
                >
                  <motion.button
                    animate={{ opacity: isDimmed ? 0.35 : 1 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => { e.stopPropagation(); handleSkillClick(skill); }}
                    className="px-3 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap border transition-all duration-200 cursor-pointer"
                    style={{
                      /* Uniform neutral colours — no per-category accent */
                      color:        isActive ? "#fff" : "rgba(255,255,255,0.72)",
                      borderColor:  isActive ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.14)",
                      background:   isActive ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)",
                      boxShadow:    isActive ? "0 0 16px rgba(255,255,255,0.12)" : "none",
                    }}
                  >
                    {skill.name}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Skill detail card ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {activeSkill && activeSkillPos && selectedCat && (() => {
          const { cx, cy } = cardOffset(activeSkillPos.x, activeSkillPos.y);
          return (
            <motion.div
              key={`card-${activeSkill.name}`}
              className="absolute z-40 rounded-2xl border p-4 pointer-events-none"
              style={{
                left: "50%",
                top: "50%",
                marginLeft: cx - CARD_W / 2,
                marginTop: cy,
                width: CARD_W,
                background: "rgba(8,12,28,0.92)",
                borderColor: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(16px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
              }}
              initial={{ scale: 0.85, opacity: 0, y: 6 }}
              animate={{ scale: 1,    opacity: 1, y: 0 }}
              exit={{    scale: 0.85, opacity: 0, y: 6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
            >
              {/* Skill name + close hint */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="text-[15px] font-bold text-white leading-tight">
                  {activeSkill.name}
                </span>
                <span
                  className="text-[12px] font-mono px-1.5 py-0.5 rounded-full shrink-0"
                  style={{
                    color: selectedCat.color,
                    background: `${selectedCat.color}20`,
                    border: `1px solid ${selectedCat.color}40`,
                  }}
                >
                  {activeSkill.years}
                </span>
              </div>

              {/* Confidence bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-white/40 uppercase tracking-widest">Confidence</span>
                  <span className="text-[13px] font-bold" style={{ color: selectedCat.color }}>
                    {activeSkill.confidence}%
                  </span>
                </div>
                {/* Track */}
                <div className="w-full h-1.5 rounded-full bg-white/8 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${selectedCat.color}cc, ${selectedCat.color})`,
                      boxShadow: `0 0 6px ${selectedCat.color}88`,
                    }}
                    initial={{ width: "0%" }}
                    animate={{ width: `${activeSkill.confidence}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
                  />
                </div>
              </div>

              {/* Category tag */}
              <div className="mt-3 pt-2.5 border-t border-white/8">
                <span className="text-[12px] text-white/30">
                  {selectedCat.label} · {activeSkill.years} professional experience
                </span>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ── Hint ────────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {!selected ? (
          <motion.p key="h1"
            className="absolute bottom-0 left-0 right-0 text-center text-[12px] text-white/20 pb-1"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            Click a category to explore its technologies
          </motion.p>
        ) : !activeSkill ? (
          <motion.p key="h2"
            className="absolute bottom-0 left-0 right-0 text-center text-[12px] text-white/20 pb-1"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            Click a skill for details · Click center to go back
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
