import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Linkedin } from 'lucide-react';
import { PROFILE_CONFIG } from '../data/portfolioData';

interface ConversionFooterProps {
  preselectedEngagement: 'retainer' | 'direct-role';
}

interface FormState {
  name: string;
  company: string;
  email: string;
  goal: string;
  engagement: string;
  message: string;
}

export const ConversionFooter: React.FC<ConversionFooterProps> = ({ preselectedEngagement }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    goal: 'Scale Paid Acquisition (Meta Ads & ROAS)',
    engagement:
      preselectedEngagement === 'direct-role'
        ? 'Direct Growth / Marketing Manager Role'
        : 'Brand Forge Agency Monthly Retainer',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      engagement:
        preselectedEngagement === 'direct-role'
          ? 'Direct Growth / Marketing Manager Role'
          : 'Brand Forge Agency Monthly Retainer',
    }));
  }, [preselectedEngagement]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim() || !form.company.trim() || !form.email.trim()) {
      setError('Please enter your name, brand or company, and a valid email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address so I can reply directly.');
      return;
    }

    if (!form.message.trim() || form.message.trim().length < 10) {
      setError('Please add a brief note (at least 10 characters) about your current marketing bottleneck or role.');
      return;
    }

    setSubmitted(true);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Growth Inquiry] ${form.company || 'New Brief'} — ${form.engagement}`
    );
    const body = encodeURIComponent(
      `Hi Bukunmi,\n\nName: ${form.name}\nBrand/Company: ${form.company}\nGoal: ${form.goal}\nEngagement Type: ${form.engagement}\n\nDetails:\n${form.message}`
    );
    return `mailto:${PROFILE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hi Bukunmi, I'm ${form.name || 'reaching out'} from ${
        form.company || 'our team'
      }. Engagement: ${form.engagement}. Goal: ${form.goal}. ${form.message}`
    );
    return `https://wa.me/2348102974987?text=${text}`;
  };

  return (
    <footer id="contact" className="bg-[#0F172A] text-white">
      {/* Conversion Capture Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 5 Cols: Closing Hook + Direct Quick Contact */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#93C5FD] tracking-wide">
              06. Direct Conversion &nbsp;·&nbsp; Book a Strategy Call
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Ready to install a marketing system that pays for itself?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Share your brand, primary growth goal, and preferred engagement path. I review every brief personally and respond within 24 hours with a clear diagnostic plan.
            </p>

            {/* Quick Contact Buttons */}
            <div className="pt-2 space-y-3">
              <div className="text-xs font-semibold text-slate-400 tracking-wide">
                Direct Channels
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href={PROFILE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#60A5FA] transition-colors text-sm font-medium text-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>WhatsApp · {PROFILE_CONFIG.phoneDisplay}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#60A5FA] transition-colors text-sm font-medium text-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>Email · {PROFILE_CONFIG.email}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#60A5FA] transition-colors text-sm font-medium text-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>LinkedIn · {PROFILE_CONFIG.linkedinDisplay}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Inquiry / Booking Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Strategy Brief Prepared</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Thank you, {form.name}. Your brief is ready to dispatch.
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Choose your fastest direct channel below to send this structured brief straight to Bukunmi Martins, or edit your details.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-xs space-y-1.5 text-slate-700">
                  <div>
                    <strong className="text-slate-900">Brand / Company:</strong> {form.company}
                  </div>
                  <div>
                    <strong className="text-slate-900">Goal:</strong> {form.goal}
                  </div>
                  <div>
                    <strong className="text-slate-900">Pathway:</strong> {form.engagement}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Pre-Filled Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Request a Growth Audit or Strategy Call
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    No generic templates — every inquiry is reviewed against your current funnel and budget.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Tunde Adeyemi"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-company"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Brand / Company
                    </label>
                    <input
                      id="lead-company"
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="e.g. Apex Motors / EdTech Co."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-goal"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Primary Growth Goal
                    </label>
                    <select
                      id="lead-goal"
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white"
                    >
                      <option>Scale Paid Acquisition (Meta Ads &amp; ROAS)</option>
                      <option>Install Full-Funnel Social &amp; DM System</option>
                      <option>Grow Organic &amp; Search Referral Traffic</option>
                      <option>Event Videography &amp; Photography Campaign</option>
                      <option>Hire In-House Growth / Marketing Lead</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-engagement"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Engagement / Budget Fit
                    </label>
                    <select
                      id="lead-engagement"
                      value={form.engagement}
                      onChange={(e) => setForm({ ...form, engagement: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white"
                    >
                      <option>Brand Forge Agency Monthly Retainer</option>
                      <option>Scoped Campaign Sprint (Project-Based)</option>
                      <option>Direct Growth / Marketing Manager Role</option>
                      <option>Event Production + Paid Distribution</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Current Bottleneck or Timeline
                  </label>
                  <textarea
                    id="lead-message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Briefly describe your product, current monthly ad or content setup, and what outcome you want over the next 90 days."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>Prepare Strategy Brief</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Bottom Footer Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-white">
              {PROFILE_CONFIG.fullName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_CONFIG.agencyName}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_CONFIG.location}</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#funnel" className="hover:text-white transition-colors">
              Funnel
            </a>
            <a href="#case-studies" className="hover:text-white transition-colors">
              Case Studies
            </a>
            <a href="#live-proof" className="hover:text-white transition-colors">
              Live Proof
            </a>
            <a href="#production" className="hover:text-white transition-colors">
              Production
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
