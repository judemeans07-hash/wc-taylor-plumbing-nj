import { motion } from 'framer-motion';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      quote:
        'Honest plumber who does great work for a fair price. He has done small jobs for us like clogged drains, and large jobs, like replacing a toilet, extending a gas line, and replacing a hot water heater, always on time and reasonably priced. Leave a message and he WILL get back to you.',
      author: 'Kat M.',
      label: '',
      featured: true,
    },
    {
      quote:
        'Had a wonderful experience with Taylor Plumbing. I called for service in the morning, and left a message. My call was returned within two hours and service was provided the same day. I was very impressed. Fair and reasonable rates. I highly recommend.',
      author: 'Mary M.',
      label: '',
      featured: false,
    },
    {
      quote:
        'This is definitely the best plumber I’ve found. He is professional, punctual, clean, has reasonable prices and does perfect work!',
      author: 'Amy S.',
      label: '',
      featured: false,
    },
    {
      quote:
        'Always Reliable and Honest. Does great work at fair prices.',
      author: 'Alyssa M.',
      label: '',
      featured: false,
    },
  ];

  return (
    <section id="reviews" className="py-32 md:py-40 bg-[#070D14] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400 block mb-3">
              Client Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Trusted by homeowners across Ocean Township & Monmouth County.
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/90 border border-white/10 px-5 py-3 rounded-lg shrink-0">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="h-4 w-[1px] bg-white/20" />
            <span className="text-xs font-mono text-slate-300">4.8★ Rated (19 Google Reviews)</span>
          </div>
        </div>

        {/* 4-Item Responsive Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 18,
                delay: idx * 0.1,
              }}
              className={`p-8 rounded-xl border flex flex-col justify-between relative ${
                rev.featured
                  ? 'bg-gradient-to-b from-slate-900 to-[#0A121E] border-sky-500/40 shadow-xl shadow-sky-500/5'
                  : 'bg-[#080E18] border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-600" />
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 italic">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">
                      {rev.author}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">{rev.label}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/40">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified Customer</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}