"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import { useState } from "react";
import { analyticsGroups, analyticsMethods } from "@/data/analytics-skills";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const filters = ["All areas", "Python", "SQL", "Visualization", "Business intelligence"];

export function AnalyticsSkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState("All areas");
  const reduced = useReducedMotion();
  const visibleGroups = analyticsGroups.filter((group) => {
    if (selectedFilter === "All areas") return true;
    const haystack = `${group.title} ${group.technologies.join(" ")}`.toLowerCase();
    if (selectedFilter === "Business intelligence") return haystack.includes("business") || haystack.includes("power bi") || haystack.includes("excel");
    return haystack.includes(selectedFilter.toLowerCase());
  });

  return (
    <section className="analytics-section section-wrap" id="analytics">
      <div className="analytics-backdrop" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <Reveal><SectionHeading index="03" eyebrow="Signal over noise" title={<>DATA ANALYTICS <span>&amp;</span><br />BUSINESS INTELLIGENCE</>} body="Turning raw data into meaningful insights through Python, SQL, data processing, visualization, and business intelligence." light /></Reveal>
      <Reveal className="analytics-topline" delay={0.08}><div className="analytics-quote"><span className="quote-mark">“</span><p>Good analysis starts with a better question.</p></div><div className="analytics-meta"><span className="live-indicator" /> EXPLORATION IN PROGRESS <span className="meta-divider">/</span> KARACHI, PK</div></Reveal>
      <Reveal className="filter-buttons analytics-filters" delay={0.1}>
        {filters.map((filter) => <button key={filter} className={selectedFilter === filter ? "filter-chip analytics-chip active" : "filter-chip analytics-chip"} type="button" onClick={() => setSelectedFilter(filter)} aria-pressed={selectedFilter === filter}>{filter}</button>)}
      </Reveal>
      <div className="analytics-grid">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group, index) => <motion.article className="analytics-card" key={group.number} layout initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.26, delay: index * 0.025 }}>
            <div className="analytics-card-head"><span>{group.number}</span><span className="tiny-signal"><i /><i /><i /><i /></span></div><p className="analytics-card-eyebrow">{group.eyebrow}</p><h3>{group.title}</h3><p className="analytics-card-copy">{group.description}</p><div className="analytics-tech">{group.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="analytics-card-tail"><span>CAPABILITY AREA</span><span>LEVEL UNVERIFIED <i /></span></div>
          </motion.article>)}
        </AnimatePresence>
      </div>
      <Reveal className="methods-band" delay={0.13}><div className="methods-title"><BarChart3 size={17} /><span>METHODS &amp; FORMAT</span></div><div className="methods-tags">{analyticsMethods.map((method) => <span key={method}>{method}</span>)}</div></Reveal>
    </section>
  );
}
