'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink, BadgeCheck } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { CERTIFICATIONS_DATA } from '@/data/profile';

const CATEGORY_COLORS: Record<string, string> = {
  cloud: 'from-orange-500 to-amber-400',
  devops: 'from-blue-500 to-cyan-400',
  security: 'from-red-500 to-rose-400',
};

export function CertificationsSection() {
  return (
    <Section
      id="certifications"
      title="Certifications"
      subtitle="Professional certifications that validate my expertise"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CERTIFICATIONS_DATA.map((cert, index) => {
          const colorClass = CATEGORY_COLORS[cert.category] || 'from-blue-500 to-purple-500';

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group glass rounded-2xl p-8 hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/10 transition-all"
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorClass} flex items-center justify-center shadow-lg`}>
                  <Award className="w-7 h-7 text-white" />
                </div>
                <BadgeCheck className="w-5 h-5 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Details */}
              <h3 className="font-semibold mb-1 leading-snug">{cert.name}</h3>
              <p className="text-sm text-muted-foreground mb-1">{cert.issuer}</p>
              <p className="text-xs text-muted-foreground/70 mb-4">
                Issued {cert.date}
                {'expiry' in cert && cert.expiry ? ` · Expires ${(cert as { expiry?: string }).expiry}` : ''}
              </p>

              {/* Credential ID */}
              <p className="text-xs font-mono text-muted-foreground/50 mb-4">
                {cert.credentialId}
              </p>

              {/* Verify link */}
              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all"
              >
                Verify Credential
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}