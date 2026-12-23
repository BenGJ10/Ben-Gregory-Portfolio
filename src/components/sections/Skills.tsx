import { motion } from 'framer-motion';
import { SKILL_GROUPS, SOFT_SKILLS } from '../../data/skills';
import { BrandIcon } from '../ui/BrandIcon';
import { reveal } from '../../lib/motion';
import { SectionHeader } from '../ui/SectionHeader';

export const Skills = () => (
  <section id="skills" className="container-page py-20 md:py-28">
    <SectionHeader
      index="05"
      label="Skills"
      title={<>The <em>toolkit</em></>}
      aside="The languages, frameworks and AWS services I’ve used in real projects. Hover over a logo to see its brand colour."
    />

    <div>
      {SKILL_GROUPS.map((group, gi) => (
        <motion.div
          key={group.label}
          {...reveal(gi * 0.04)}
          className="grid grid-cols-1 gap-4 border-b border-rule py-6 first:pt-0 md:grid-cols-12 md:gap-10"
        >
          <h3 className="label pt-1.5 md:col-span-2">{group.label}</h3>
          <ul className="flex flex-wrap gap-x-2 gap-y-2 md:col-span-10">
            {group.skills.map((skill) => (
              <li key={skill.name}>
                <span className="group inline-flex cursor-default items-center gap-2 rounded-full border border-transparent px-3 py-1.5 text-[14px] text-ink-soft transition-colors duration-300 hover:border-rule hover:bg-surface">
                  {skill.icon && <BrandIcon icon={skill.icon} className="h-4 w-4 text-ink/75" />}
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
      <motion.div {...reveal(0.1)} className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:gap-10">
        <h3 className="label pt-0.5 md:col-span-2">Working style</h3>
        <p className="font-serif text-[22px] italic leading-snug text-ink-soft md:col-span-10">{SOFT_SKILLS.join(' · ')}</p>
      </motion.div>
    </div>
  </section>
);
