'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn } from '@/lib/utils';
import { Container } from './Container';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'security', label: 'Security' },
  { id: 'contact', label: 'Contact' },
] as const;

const navListVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05, delayChildren: 0.2 },
  },
};

const navItemVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useScrollSpy(NAV_ITEMS.map((item) => item.id), 80);

  // Scroll state
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock while menu is open
  useEffect(() => {
    if (!isOpen) return;
    const scrollY = window.scrollY;
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setIsOpen(false);

    // Wait for body scroll lock cleanup to restore body styles before scrolling
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (id === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        const target = document.getElementById(id);
        if (target) {
          const offset = 68;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      });
    });
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isGlass = isScrolled;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 will-change-transform',
        'transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out',
        isGlass
          ? 'border-b border-white/[0.06] bg-background/70 shadow-[0_8px_32px_rgba(0,0,0,0.22)] backdrop-blur-2xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <Container>
        <div
          className={cn(
            'grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-300 ease-out',
            isScrolled ? 'h-[68px]' : 'h-[76px]'
          )}
        >
          {/* Logo */}
          <div className="flex items-center justify-start">
            <a
              href="#hero"
              onClick={handleLogoClick}
              aria-label="Back to top"
              className="group flex cursor-pointer items-center gap-3 rounded-xl pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 transition-shadow duration-300 ease-out group-hover:shadow-[0_0_24px_rgba(99,102,241,0.55)]">
                <span className="text-sm font-bold text-white">K</span>
              </div>
              <span className="hidden text-[15px] font-semibold tracking-tight text-foreground transition-colors duration-[250ms] ease-out group-hover:text-primary sm:inline">
                krishna.dev
              </span>
            </a>
          </div>

          {/* Desktop links */}
          <motion.ul
            className="hidden items-center gap-6 lg:flex"
            initial="hidden"
            animate="show"
            variants={navListVariants}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <motion.li key={item.id} variants={navItemVariants}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'group relative flex min-h-[44px] items-center justify-center rounded-md px-3 text-[15px] font-medium tracking-[0.2px]',
                      'transition-[color,transform,text-shadow] duration-[250ms] ease-out',
                      'hover:-translate-y-[2px]',
                      'focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary',
                      isActive
                        ? 'text-primary [text-shadow:0_0_16px_rgba(59,130,246,0.45)]'
                        : 'text-foreground/60 hover:text-foreground hover:[text-shadow:0_0_12px_rgba(59,130,246,0.35)]'
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-x-3 -bottom-[3px] h-[2px] rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                      />
                    )}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-[3px] h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-primary/70 to-accent/70 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    )}
                  </a>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Right actions */}
          <div className="flex items-center justify-end gap-2 lg:-mr-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-foreground transition-[transform,border-color,box-shadow] duration-[250ms] ease-out hover:-translate-y-[1px] hover:border-white/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>

            <button
              onClick={() => setIsOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-[background-color,transform] duration-[250ms] ease-out hover:scale-105 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/[0.06] overflow-hidden bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col px-4 py-3">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => scrollToSection(e, item.id)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className={cn(
                      'flex min-h-[44px] items-center gap-3 rounded-lg px-4 py-3 text-[15px] font-medium transition-colors duration-200',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-foreground/70 hover:bg-white/5 hover:text-foreground'
                    )}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full transition-colors',
                        isActive ? 'bg-primary' : 'bg-transparent'
                      )}
                    />
                    {item.label}
                  </motion.a>
                );
              })}

              {/* Resume button */}
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, delay: NAV_ITEMS.length * 0.04 }}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Resume
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}