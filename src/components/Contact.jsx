import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { cn } from '../utils/cn';
import {
  VIEWPORT_CONFIG,
  fadeUpVariant,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

export const Contact = ({ content }) => {
  const [selectedType, setSelectedType] = useState(0);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    const projectType = content.contact.form.projectOptions[selectedType] || '';
    const subject = `${projectType || content.contact.title} — ${formState.name.trim()}`;
    const body = [
      `${content.contact.form.nameLabel}: ${formState.name.trim()}`,
      `${content.contact.form.emailLabel}: ${formState.email.trim()}`,
      `${content.contact.form.projectLabel}: ${projectType}`,
      '',
      formState.message.trim(),
    ].join('\n');
    window.location.href = `mailto:${portfolioData.contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const resetForm = () => {
    setFormState({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[var(--bg-base)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-base/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="ambient-orb pointer-events-none absolute bottom-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-[720px] h-[520px] rounded-full blur-3xl opacity-75"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="max-w-3xl mb-14"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-accent)] mb-4">
            <span className="h-px w-8 bg-gold-base/70" />
            <span>{content.contact.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.2] mb-4">
            {content.contact.title}
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {content.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5 space-y-4"
          >
            <motion.a
              variants={staggerItem}
              href={`mailto:${portfolioData.contactInfo.email}`}
              className="surface-card rounded-2xl p-6 flex items-center gap-5 group hover:-translate-y-0.5"
            >
              <span className="h-12 w-12 shrink-0 rounded-xl bg-gold-base/12 border border-gold-base/30 text-[var(--gold-accent)] flex items-center justify-center group-hover:bg-gold-base group-hover:text-charcoal-base transition-colors duration-300">
                <Mail size={20} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                  {content.contact.emailTitle}
                </p>
                <p className="text-base font-bold text-[var(--text-primary)] truncate" dir="ltr">
                  {portfolioData.contactInfo.email}
                </p>
              </div>
            </motion.a>

            <motion.div
              variants={staggerItem}
              className="surface-card rounded-2xl p-6 flex items-center gap-5 group"
            >
              <span className="h-12 w-12 shrink-0 rounded-xl bg-gold-base/12 border border-gold-base/30 text-[var(--gold-accent)] flex items-center justify-center">
                <Phone size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                  {content.contact.phoneTitle}
                </p>
                <p className="text-base font-bold text-[var(--text-primary)]" dir="ltr">
                  {portfolioData.contactInfo.phone}
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="surface-card rounded-2xl p-6 flex items-center gap-5"
            >
              <span className="h-12 w-12 shrink-0 rounded-xl bg-gold-base/12 border border-gold-base/30 text-[var(--gold-accent)] flex items-center justify-center">
                <MapPin size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">
                  {content.contact.locationTitle}
                </p>
                <p className="text-base font-bold text-[var(--text-primary)]">
                  {content.contact.locationValue}
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItem}
              className="p-5 rounded-2xl border border-gold-base/25 bg-gold-base/[0.06] flex items-center gap-3 text-sm text-[var(--gold-accent)] font-medium"
            >
              <Clock size={18} className="shrink-0" />
              <span>{content.contact.responseNote}</span>
            </motion.div>
          </motion.div>

          {/* Inquiry Form Card */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            custom={0.14}
            className="lg:col-span-7 surface-card rounded-3xl p-7 sm:p-9"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="h-16 w-16 mx-auto rounded-full bg-gold-base/15 border border-gold-base/40 text-[var(--gold-accent)] flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                    {content.contact.form.sentTitle}
                  </h3>
                  <p className="text-[var(--text-secondary)] max-w-md mx-auto">
                    {content.contact.form.sentDesc}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 inline-flex items-center justify-center px-6 py-3 rounded-full border border-[var(--border-subtle)] hover:border-gold-base/50 text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {content.contact.form.sendAnother}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Project Type Pills */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                      {content.contact.form.projectLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {content.contact.form.projectOptions.map((option, idx) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedType(idx)}
                          className={cn(
                            'px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-250 cursor-pointer',
                            selectedType === idx
                              ? 'bg-gold-base text-charcoal-base border-gold-base font-bold'
                              : 'bg-[var(--bg-base)]/60 border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-gold-base/45'
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        {content.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder={content.contact.form.namePlaceholder}
                        className="w-full rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-gold-base focus:ring-2 focus:ring-gold-base/15 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[var(--text-secondary)]"
                      >
                        {content.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder={content.contact.form.emailPlaceholder}
                        dir="ltr"
                        className="w-full rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-gold-base focus:ring-2 focus:ring-gold-base/15 transition-all text-start"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {content.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder={content.contact.form.messagePlaceholder}
                      className="w-full rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] px-4 py-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:outline-none focus:border-gold-base focus:ring-2 focus:ring-gold-base/15 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="gold-cta-shadow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-gold-base hover:bg-gold-soft text-charcoal-base font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <span>{content.contact.form.send}</span>
                    <Send
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                    />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
