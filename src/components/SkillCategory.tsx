import { motion } from 'framer-motion';

interface SkillCategoryProps {
  title: string;
  items: string[];
  index?: number;
}

export default function SkillCategory({ title, items, index = 0 }: SkillCategoryProps) {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{
        duration: 4 + (index % 2),
        repeat: Infinity,
        ease: 'easeInOut',
        delay: index * 0.3,
      }}
      className="glass-card rounded-2xl p-5 h-full"
    >
      <h4 className="font-mono text-sm font-semibold text-primary mb-4 border-b border-white/12 pb-2.5">
        {title}
      </h4>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="text-sm text-foreground/85 flex items-center before:content-['▹'] before:text-primary before:mr-2"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
