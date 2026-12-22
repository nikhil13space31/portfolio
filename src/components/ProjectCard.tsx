import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="glass-card rounded-2xl p-6 md:p-7 flex flex-col group h-full"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 rounded-xl glass-pill border-primary/25">{icon}</div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-foreground/75 hover:text-primary transition-colors p-2 rounded-lg glass-pill"
            title="Open Link"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      <h4 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{title}</h4>
      <p className="text-foreground/85 text-sm leading-relaxed flex-1 mb-6">{description}</p>

      <div className="flex flex-wrap gap-2 font-mono text-xs text-primary mb-4">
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
            className="inline-flex items-center gap-2 font-mono text-xs font-bold text-primary hover:underline group-hover:translate-x-1 transition-all"
          >
            Visit Live Platform <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </motion.div>
  );
}
