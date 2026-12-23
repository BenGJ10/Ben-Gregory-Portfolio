import { ArrowUp } from 'lucide-react';
import { Monogram } from '../ui/Monogram';
import { PROFILE } from '../../data/profile';

export const Footer = () => (
  <footer className="relative z-10 border-t border-rule">
    <div className="container-page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3 text-ink">
        <Monogram className="h-8 w-8" />
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </div>
      <p className="label normal-case tracking-[0.04em]">Deployed on AWS: S3, CloudFront and Route 53.</p>
      <a href="#top" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
        Back to top
        <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      </a>
    </div>
  </footer>
);
