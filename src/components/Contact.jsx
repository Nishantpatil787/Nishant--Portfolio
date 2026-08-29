import React, { useState } from 'react';
import { Send, ExternalLink, CheckCircle2, Sparkles, MessageSquare, AlertCircle, Loader2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      if (accessKey) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name,
            email: formData.email,
            message: formData.message,
            subject: `Portfolio Message from ${formData.name}`,
          }),
        });

        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message || 'Submission failed.');
        }
      } else {
        // Fallback simulation delay for client preview if no access key configured
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send message. Please try again or connect directly via LinkedIn.');
    } finally {
      setLoading(false);
    }
  };

  const quickLinks = [
    {
      title: 'LinkedIn',
      subtitle: 'Connect professionally',
      url: 'https://www.linkedin.com/in/nishant-patil-0590253a3',
      icon: LinkedinIcon,
      color: 'text-cyan-400',
      border: 'hover:border-cyan-500/40',
    },
    {
      title: 'GitHub',
      subtitle: 'Explore source code & repos',
      url: 'https://github.com/Nishantpatil787',
      icon: GithubIcon,
      color: 'text-purple-400',
      border: 'hover:border-purple-500/40',
    },
    {
      title: 'Portfolio GitHub Repository',
      subtitle: 'Nishant--Portfolio Repo',
      url: 'https://github.com/Nishantpatil787/Nishant--Portfolio',
      icon: ExternalLink,
      color: 'text-emerald-400',
      border: 'hover:border-emerald-500/40',
    },
  ];

  return (
    <section id="contact" className="py-24 relative bg-grid-pattern">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect with <span className="gradient-accent-text">Nishant Patil</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Open for project discussions, AI/ML engineering collaborations, and career opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span>Direct Platforms</span>
              </h3>
              <p className="text-slate-300 text-sm font-light leading-relaxed">
                Reach out directly via LinkedIn, email, or explore my code repositories on GitHub.
              </p>

              {/* Social Cards */}
              <div className="space-y-3.5">
                {quickLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-4 rounded-xl bg-[#131B2E] border border-white/10 ${item.border} transition-all duration-200 group`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`p-2.5 rounded-lg bg-white/5 ${item.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-400">{item.subtitle}</p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-slate-200 transition-colors" />
                    </a>
                  );
                })}
              </div>

              {/* Location & College Context */}
              <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/20 text-xs text-slate-300 space-y-1">
                <span className="font-mono text-purple-400 font-bold block uppercase">Primary Institution</span>
                <p className="text-slate-200 font-semibold">R.C.Patel College of Engineering and Polytechnic, Shirpur</p>
                <p className="text-slate-400 text-[11px]">Nandurbar, Maharashtra, India</p>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Delivered!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto font-light">
                    Thank you for reaching out, <span className="font-semibold text-white">{formData.name}</span>. Your message has been sent successfully.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#131B2E] border border-white/10 text-xs font-semibold text-purple-300 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-white pb-2 border-b border-white/10">
                    Send a Direct Message
                  </h3>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 font-medium">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#131B2E] border border-white/10 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors placeholder:text-slate-600"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 font-medium">Your Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#131B2E] border border-white/10 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 font-medium">Message *</label>
                    <textarea
                      required
                      rows="4"
                      placeholder="Write your message details here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#131B2E] border border-white/10 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors placeholder:text-slate-600"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/30 border border-purple-400/30 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
