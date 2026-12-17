import EnquiryPhone from './EnquiryPhone';
import { EnquiryReceipt, useEnquiry } from './EnquirySubmission';
import LoadingSpinner from './LoadingSpinner';
import React, { useState, useEffect, useCallback } from 'react';
import { X, Sparkles, Calendar, Gem, Clock, MapPin, Send } from 'lucide-react';

import { useScrollLock } from '../utils/scroll';

export default function BespokeModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const emptyForm = {
    name: '',
    email: '',
    phone: '',
    category: 'Solitaire Ring',
    gemstone: 'Natural Solitaire Diamond (GIA)',
    metal: '18K Champagne Yellow Gold',
    targetBudget: '₹ 75,000 - ₹ 2,00,000 (Solitaires & Bands)',
    consultationType: 'Flagship Studio',
    preferredDate: '',
    notes: ''
  };
  const [formData, setFormData] = useState(emptyForm);
  const { submitted, sending, error, reset, handleSubmit } = useEnquiry('bespoke', formData, () => setFormData(emptyForm));

  useScrollLock(isOpen);

  const resetAndClose = useCallback(() => {
    if (sending) return;
    reset();
    setStep(1);
    onClose();
  }, [onClose, sending]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') resetAndClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, resetAndClose]);

  if (!isOpen) return null;


  return (
    <div
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book a Custom Design Consultation"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0D0417]/90 backdrop-blur-2xl animate-fade-in overflow-y-auto overscroll-contain bespoke-modal-overlay"
    >
      <div 
        className="relative w-full max-w-2xl bg-gradient-to-b from-[#1A0B2E] via-[#140824] to-[#0D0417] border border-[#D4AF37]/50 rounded-3xl p-6 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.85)] my-auto bespoke-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={resetAndClose}
          aria-label="Close consultation"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0D0417]/80 border border-[#D4AF37]/40 flex items-center justify-center text-[#E9C885] hover:text-[#F9F6F0] hover:border-[#E9C885] transition-all bespoke-modal-close-btn"
        >
          <X className="w-4 h-4 bespoke-close-icon" />
        </button>

        {submitted ? (
          <EnquiryReceipt bespoke onDone={resetAndClose} />
        ) : (
          <div className="bespoke-form-container">
            {/* Header */}
            <div className="text-center mb-8 bespoke-header">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#D4AF37]/40 bg-[#0D0417]/60 text-[10px] uppercase tracking-[0.25em] text-[#E9C885] mb-2 font-semibold bespoke-eyebrow-badge">
                <Gem className="w-3.5 h-3.5 bespoke-gem-icon" />
                <span className="bespoke-eyebrow-text">Private Atelier Commission</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#F9F6F0] font-light bespoke-header-title">
                Book a Custom Design Consultation
              </h3>
              <p className="text-xs text-[#F9F6F0]/70 mt-1 bespoke-header-step">
                Step {step} of 2 · "Minimal Weight, Maximum Brilliance"
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bespoke-modal-form">
              {step === 1 ? (
                /* Step 1: Design Preferences */
                <div className="space-y-4 bespoke-step-one">
                  <div className="bespoke-form-group">
                    <label htmlFor="bespoke-category" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-2 font-semibold bespoke-form-label">
                      Creation Category
                    </label>
                    <select id="bespoke-category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-select"
                    >
                      <option>Solitaire Ring</option>
                      <option>Kerala Bespoke Mookuthi (Nose Pin)</option>
                      <option>Cascade Diamond Choker Suite</option>
                      <option>Sunburst Medallion Pendant</option>
                      <option>Lattice Bangles & Kadas</option>
                      <option>Heirloom Stone Resetting</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bespoke-form-row">
                    <div className="bespoke-form-group">
                      <label htmlFor="bespoke-gemstone" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-2 font-semibold bespoke-form-label">
                        Gemstone Priority
                      </label>
                      <select id="bespoke-gemstone"
                        value={formData.gemstone}
                        onChange={(e) => setFormData({ ...formData, gemstone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-select"
                      >
                        <option>Natural Solitaire Diamond (GIA)</option>
                        <option>Colombian Pear Emerald</option>
                        <option>Burmese Pigeon Blood Ruby</option>
                        <option>Ceylon Cornflower Sapphire</option>
                        <option>Royal Amethyst & Diamond Wing</option>
                      </select>
                    </div>

                    <div className="bespoke-form-group">
                      <label htmlFor="bespoke-metal" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-2 font-semibold bespoke-form-label">
                        Precious Metal Choice
                      </label>
                      <select id="bespoke-metal"
                        value={formData.metal}
                        onChange={(e) => setFormData({ ...formData, metal: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-select"
                      >
                        <option>18K Champagne Yellow Gold</option>
                        <option>18K Sculpted Rose Gold</option>
                        <option>950 Pure Platinum</option>
                        <option>Two-Tone Rose & White Gold</option>
                      </select>
                    </div>
                  </div>

                  <div className="bespoke-form-group">
                    <label htmlFor="bespoke-targetBudget" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-2 font-semibold bespoke-form-label">
                      Target Budget Range
                    </label>
                    <select id="bespoke-targetBudget"
                      value={formData.targetBudget}
                      onChange={(e) => setFormData({ ...formData, targetBudget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-select"
                    >
                      <option>₹ 30,000 - ₹ 75,000 (Mookuthi & Studs)</option>
                      <option>₹ 75,000 - ₹ 2,00,000 (Solitaires & Bands)</option>
                      <option>₹ 2,00,000 - ₹ 5,00,000 (Pendants & Bangles)</option>
                      <option>₹ 5,00,000+ (Imperial Heirlooms & Suites)</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9C885] text-[#0D0417] text-xs font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all bespoke-next-step-btn"
                  >
                    Proceed to Guest & Date Details →
                  </button>
                </div>
              ) : (
                /* Step 2: Contact & Studio Booking */
                <div className="space-y-4 bespoke-step-two">
                  <div className="bespoke-form-group">
                    <label htmlFor="bespoke-name" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-1 font-semibold bespoke-form-label">
                      Your Full Name *
                    </label>
                    <input id="bespoke-name"
                      type="text"
                      required
                      placeholder="e.g. Rohith Nambiar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-input"
                    />
                  </div>

                  <div className="bespoke-form-group">
                    <label htmlFor="bespoke-email" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-1 font-semibold bespoke-form-label">
                      Email Address *
                    </label>
                    <input id="bespoke-email"
                      type="email"
                      required
                      placeholder="vip@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-input"
                    />
                  </div>

                  <EnquiryPhone value={formData.phone} onChange={phone => setFormData({ ...formData, phone })} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bespoke-form-row">
                    <div className="bespoke-form-group">
                      <label htmlFor="bespoke-consultationType" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-1 font-semibold bespoke-form-label">
                        Consultation Mode
                      </label>
                      <select id="bespoke-consultationType"
                        value={formData.consultationType}
                        onChange={(e) => setFormData({ ...formData, consultationType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-select"
                      >
                        <option>Flagship Studio</option>
                        <option>Private Encrypted Video Session</option>
                        <option>At-Home VIP Viewing (Kerala)</option>
                      </select>
                    </div>

                    <div className="bespoke-form-group">
                      <label htmlFor="bespoke-preferredDate" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-1 font-semibold bespoke-form-label">
                        Preferred Date
                      </label>
                      <input id="bespoke-preferredDate"
                        type="date"
                        min={new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())}
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none bespoke-form-input"
                      />
                    </div>
                  </div>

                  <div className="bespoke-form-group">
                    <label htmlFor="bespoke-notes" className="text-xs uppercase tracking-wider text-[#E9C885] block mb-1 font-semibold bespoke-form-label">
                      Custom Vision / Inspiration Notes
                    </label>
                    <textarea id="bespoke-notes" maxLength={4000}
                      rows="2"
                      placeholder="Specify diamond shape, heirloom remodeling ideas, or special anniversary engravings..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#0D0417] border border-[#D4AF37]/30 text-sm text-[#F9F6F0] focus:border-[#E9C885] focus:outline-none resize-none bespoke-form-textarea"
                    />
                  </div>

                  <div className="flex gap-3 bespoke-form-actions">
                    <button
                      type="button"
                      disabled={sending} onClick={() => setStep(1)}
                      className="px-5 py-3 rounded-full border border-white/20 text-[#F9F6F0]/70 text-xs font-semibold uppercase tracking-wider hover:text-[#F9F6F0] bespoke-back-step-btn"
                    >
                      ← Back
                    </button>

                    <button
                      type="submit" disabled={sending}
                      className="flex-1 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E9C885] text-[#0D0417] text-xs font-bold uppercase tracking-[0.2em] shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 bespoke-submit-btn"
                    >
                      {sending ? <LoadingSpinner size={16} /> : <Send className="w-3.5 h-3.5 bespoke-submit-icon" />}
                      <span className="bespoke-submit-text">{sending ? 'Sending...' : 'Send Enquiry'}</span>
                    </button>
                  </div>
                </div>
              )}
              {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
