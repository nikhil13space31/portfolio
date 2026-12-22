import React, { useState } from 'react';
import { Layers, ChevronDown, ChevronUp } from 'lucide-react';

interface ExperienceItemProps {
  title: string;
  company: string;
  date: string;
  description: string[];
  imagePlaceholder?: string;
  customEmbed?: React.ReactNode;
  defaultOpenMobile?: boolean;
}

export default function ExperienceItem({
  title,
  company,
  date,
  description,
  imagePlaceholder,
  customEmbed,
  defaultOpenMobile = false,
}: ExperienceItemProps) {
  const [expanded, setExpanded] = useState(defaultOpenMobile);

  return (
    <div className="relative group glass-card rounded-2xl p-5 md:p-8">
      {/* Timeline dot */}
      <div className="absolute -left-[31px] md:-left-[47px] top-7 md:top-8 w-3.5 h-3.5 bg-background border-2 border-primary rounded-full shadow-[0_0_12px_rgba(0,255,102,0.55)] group-hover:bg-primary transition-colors z-10" />

      <div className="mb-2 md:mb-3 flex flex-col md:flex-row md:justify-between md:items-baseline gap-2">
        <h4 className="text-lg md:text-xl font-bold text-foreground">
          {title} <span className="text-primary">@ {company}</span>
        </h4>
        <span className="text-xs text-foreground/85 px-3 py-1 rounded-full glass-pill w-fit shrink-0">
          {date}
        </span>
      </div>

      {/* Desktop: always show all bullets. Mobile: preview first bullet or expand all. */}
      <ul className="space-y-2.5 md:space-y-3 mt-3 md:mt-4">
        {description.map((item, i) => (
          <li
            key={i}
            className={`text-sm md:text-base text-foreground/85 items-start ${
              !expanded && i > 0 ? 'hidden md:flex' : 'flex'
            }`}
          >
            <span className="text-primary mr-2 mt-0.5 shrink-0">▹</span>
            <span className={`leading-relaxed ${!expanded && i === 0 ? 'line-clamp-2 md:line-clamp-none' : ''}`}>
              {item}
            </span>
          </li>
        ))}
      </ul>

      {customEmbed && (
        <div className={`${expanded ? 'block' : 'hidden md:block'} mt-6 z-20 relative`}>
          {customEmbed}
        </div>
      )}

      {imagePlaceholder && !customEmbed && (
        <div className={`${expanded ? 'flex' : 'hidden md:flex'} mt-6 rounded-xl border border-white/15 border-dashed p-12 flex-col items-center justify-center text-center bg-black/25 backdrop-blur-md z-20 relative`}>
          <Layers className="w-8 h-8 text-muted-foreground mb-4" />
          <p className="text-sm text-muted-foreground max-w-sm">
            {imagePlaceholder}
            <br />
            <br />
            (Please upload the results/photos so I can update this component!)
          </p>
        </div>
      )}

      {/* Mobile expand/collapse toggle */}
      {(description.length > 1 || Boolean(customEmbed)) && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="md:hidden mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer py-1"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" /> Show less
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" /> Read full details
            </>
          )}
        </button>
      )}
    </div>
  );
}
