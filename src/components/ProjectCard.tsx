import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  link?: string;
  icon: React.ReactNode;
  index?: number;
}

export default function ProjectCard({
  title,
  tags,
  description,
  link,
  icon,
  index = 0,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="glass-card rounded-2xl p-5 md:p-7 flex flex-col group h-full"
    >
      <div className="flex justify-between items-start mb-4 md:mb-6">
        <div className="p-2.5 md:p-3 rounded-xl glass-pill border-primary/25">{icon}</div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-foreground/75 hover:text-primary transition-colors p-2 rounded-lg glass-pill"
            title="Open Link"
            aria-label={`Open ${title}`}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      <h4 className="text-lg md:text-xl font-bold mb-2 md:mb-3 text-foreground group-hover:text-primary transition-colors">
        {title}
      </h4>

      <div className="flex-1 mb-4 md:mb-6">
        <p
          className={`text-foreground/85 text-sm leading-relaxed ${
            expanded ? '' : 'line-clamp-3 md:line-clamp-none'
          }`}
        >
          {description}
        </p>
        {description.length > 140 && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="md:hidden mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" /> Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" /> Read more
              </>
            )}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 text-xs font-medium text-primary mb-4">
        {tags.map((tag, i) => (
          <span key={i} className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25">
            {tag}
          </span>
        ))}
      </div>

      {link && (
        <div className="pt-3 border-t border-white/10">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline group-hover:translate-x-1 transition-all"
          >
            Visit Live Platform <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </motion.div>
  );
}
