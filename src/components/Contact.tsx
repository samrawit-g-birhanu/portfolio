import { useState } from 'react';
import { Send, Check } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section id="section-6" className="pt-16 sm:pt-28 pb-24 sm:pb-40 ml-0 sm:ml-4 lg:ml-8">
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase leading-none">
        Let's Work
      </h2>
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase text-gray-700 mb-8 sm:mb-14 leading-none">
        Together
      </h2>

      <div className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="bg-portfolio-secondary rounded-xl sm:rounded-2xl p-4 sm:p-8 space-y-4 sm:space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="space-y-1.5">
              <label className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-semibold">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-portfolio-input border border-portfolio-border focus:border-orange-500 rounded-lg h-11 sm:h-10 px-3 text-sm text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-semibold">
                Email
              </label>
              <input
                type="email"
                placeholder="Your email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-portfolio-input border border-portfolio-border focus:border-orange-500 rounded-lg h-11 sm:h-10 px-3 text-sm text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-semibold">
              Subject
            </label>
            <div className="relative">
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-portfolio-input border border-portfolio-border focus:border-orange-500 rounded-lg h-11 sm:h-10 px-3 pr-10 text-sm text-white outline-none transition-colors cursor-pointer appearance-none"
              >
                <option value="">Select</option>
                {portfolioData.contactSubjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              <svg
                className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-semibold">
              Message
            </label>
            <textarea
              placeholder="Message..."
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-portfolio-input border border-portfolio-border focus:border-orange-500 rounded-lg sm:rounded-xl p-3 sm:p-4 min-h-[100px] text-sm text-white placeholder-gray-500 outline-none transition-colors resize-y"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={submitted}
            className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 disabled:bg-orange-500/50 disabled:cursor-not-allowed text-white font-medium py-3 sm:py-2.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group text-sm sm:text-base"
          >
            <span>{submitted ? 'Message Sent!' : 'Send Message'}</span>
            {submitted ? (
              <Check size={20} />
            ) : (
              <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
