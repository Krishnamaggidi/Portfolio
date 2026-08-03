'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Download,
  Clock,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Section } from '@/components/layout/Section';
import { PROFILE } from '@/data/profile';
import { cn } from '@/lib/utils';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, honeypot: '' }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to send message. Please try again or contact me directly.'
      );
    }
  };

  const isFormValid = () => {
    return (
      formData.name.trim() &&
      formData.email.trim() &&
      formData.subject.trim() &&
      formData.message.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    );
  };

  return (
    <Section
      id="contact"
      title="Get in Touch"
      subtitle="Let's build something great together"
    >
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-stretch">
        {/* Left — Compact "Let's Connect" card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex"
        >
          <div className="glass rounded-2xl p-8 flex flex-col w-full">
            <h3 className="text-lg font-semibold text-foreground mb-6">Let&apos;s Connect</h3>

            {/* Contact details */}
            <div className="space-y-5 flex-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center group-hover:bg-primary/10 transition-all duration-200 flex-shrink-0 group-hover:shadow-[0_0_12px_rgba(59,130,246,0.15)]">
                  <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground/70 mb-0.5">Email</p>
                  <p className="text-sm text-foreground/90 group-hover:text-primary truncate transition-colors">{PROFILE.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground/70 mb-0.5">Location</p>
                  <p className="text-sm text-foreground/90">{PROFILE.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-muted-foreground/70 mb-0.5">Availability</p>
                  <p className="text-sm text-foreground/90">Open to DevSecOps / Cloud Engineer roles</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-6 pt-6 border-t border-white/[0.06]">
              <p className="text-[11px] text-muted-foreground/50 uppercase tracking-wider mb-3">Socials</p>
              <div className="flex flex-col gap-2">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.06] hover:border-white/[0.12] hover:shadow-[0_0_12px_rgba(255,255,255,0.03)] transition-all duration-200"
                  aria-label="GitHub"
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.06] hover:border-white/[0.12] hover:shadow-[0_0_12px_rgba(255,255,255,0.03)] transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Resume download */}
            <a
              href={PROFILE.resumeUrl}
              download
              className="mt-5 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/[0.08] hover:border-white/[0.15] hover:shadow-[0_0_12px_rgba(255,255,255,0.04)] transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>

            {/* Available for */}
            <div className="mt-5 pt-5 border-t border-white/[0.06]">
              <p className="text-[11px] text-muted-foreground/50 uppercase tracking-wider mb-2.5">Available for</p>
              <ul className="space-y-1.5">
                <li className="flex items-center gap-2 text-xs text-muted-foreground/80">
                  <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                  DevSecOps &amp; Cloud Engineering
                </li>
                <li className="flex items-center gap-2 text-xs text-muted-foreground/80">
                  <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                  CI/CD Pipeline Automation
                </li>
                <li className="flex items-center gap-2 text-xs text-muted-foreground/80">
                  <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                  Contract &amp; Freelance Projects
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Right — Contact form (unchanged) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex"
        >
          <div className="glass rounded-2xl p-7 md:p-9 flex flex-col w-full">
            <h3 className="text-xl font-semibold mb-2">Send me a message</h3>
            <p className="text-sm text-muted-foreground mb-6">
              I typically respond within 24 hours
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
              {/* Honeypot anti-bot field — hidden from humans */}
              <input
                type="text"
                name="honeypot"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-label="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                    className="input"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-label="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={status === 'loading'}
                    className="input"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject *
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  autoComplete="organization-title"
                  aria-label="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                  className="input"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  autoComplete="off"
                  aria-label="Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={status === 'loading'}
                  rows={6}
                  className="input resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">
                    Message sent successfully! I&apos;ll get back to you soon.
                  </span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{errorMessage}</span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={!isFormValid() || status === 'loading'}
                className={cn(
                  'w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all',
                  'bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:shadow-blue-500/30',
                  'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none'
                )}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}