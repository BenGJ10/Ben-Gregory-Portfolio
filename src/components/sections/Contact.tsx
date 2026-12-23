import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, SOCIALS } from '../../data/profile';
import { BrandIcon } from '../ui/BrandIcon';
import { Reveal } from '../ui/Reveal';
import { reveal } from '../../lib/motion';

const FORM_ACTION = 'https://formsubmit.co/bengj1015@gmail.com';

const Field = ({ label, name, type = 'text', placeholder, textarea = false }: { label: string; name: string; type?: string; placeholder: string; textarea?: boolean }) => {
  const cls =
    'peer w-full border-0 border-b border-rule-strong bg-transparent px-0 py-3 text-[16px] text-ink placeholder:text-faint transition-colors duration-300 focus:border-forest focus:outline-none focus:ring-0';
  return (
    <label className="block">
      <span className="label">{label}</span>
      {textarea ? (
        <textarea name={name} rows={4} required placeholder={placeholder} className={`${cls} resize-none`} />
      ) : (
        <input type={type} name={name} required placeholder={placeholder} className={cls} />
      )}
    </label>
  );
};

export const Contact = () => (
  <section id="contact" className="border-t border-rule bg-paper-deep/60">
    <div className="container-page py-20 md:py-28">
      <Reveal>
        <p className="label mb-6 flex items-center gap-3">
          <span className="text-forest">07</span>
          <span aria-hidden className="h-px w-6 bg-rule-strong" />
          Contact
        </p>
        <h2 className="max-w-4xl font-serif text-5xl leading-[1.02] tracking-[-0.015em] text-ink md:text-7xl">
          Let’s build something <em className="text-forest">reliable</em>.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-16 md:mt-20 md:grid-cols-12">
        <Reveal className="md:col-span-5" delay={0.05}>
          <p className="max-w-sm text-[16px] leading-relaxed text-ink-soft">
            I’m happy to talk about backend roles, cloud architecture or anything you’re building. Email is the fastest way to reach me.
          </p>
          <a href={`mailto:${PROFILE.email}`} className="group mt-8 inline-flex items-center gap-2 font-serif text-[26px] text-ink sm:text-3xl">
            <span className="link">{PROFILE.email}</span>
            <ArrowUpRight size={20} className="text-forest transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <ul className="mt-10 border-t border-rule">
            {SOCIALS.map((s) => (
              <li key={s.label} className="border-b border-rule">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-3.5 text-[15px] text-ink-soft hover:text-ink">
                  <span className="inline-flex items-center gap-3">
                    {s.icon && <BrandIcon icon={s.icon} className="h-4 w-4 text-muted" />}
                    {s.label}
                  </span>
                  <ArrowUpRight size={15} className="text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] text-muted">Based in {PROFILE.location} · IST (UTC+5:30)</p>
        </Reveal>

        <motion.form {...reveal(0.12)} action={FORM_ACTION} method="POST" className="space-y-8 md:col-span-6 md:col-start-7">
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@company.com" />
          </div>
          <Field label="Subject" name="_subject" placeholder="Backend role, collaboration, a question…" />
          <Field label="Message" name="message" placeholder="Tell me a little about it" textarea />
          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper transition-colors duration-200 hover:bg-forest"
          >
            Send message
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </motion.form>
      </div>
    </div>
  </section>
);
