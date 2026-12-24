import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Experience() {
  const [otherOpen, setOtherOpen] = useState(false);

  return (
    <section id="section-2" className="py-16 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase leading-none">
        Work
      </h2>
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase text-gray-700 mb-8 sm:mb-14 leading-none">
        Experience
      </h2>

      <div className="space-y-6 sm:space-y-8 max-w-2xl">
        {portfolioData.experience.map((exp) => (
          <a
            key={exp.company}
            href={exp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block group cursor-pointer py-2 active:bg-white/5 rounded-lg transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-1">
                  <h3 className="text-xl sm:text-2xl font-bold group-hover:text-orange-500 transition-colors">
                    {exp.company}
                  </h3>
                  <span className="text-xs sm:text-sm px-2 sm:px-3 py-0.5 sm:py-1 bg-orange-500/10 text-orange-500 rounded-full w-fit">
                    {exp.role}
                  </span>
                </div>
                {exp.bullets && (
                  <ul className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed max-w-lg list-disc pl-5 space-y-1.5 marker:text-orange-500/70">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {exp.description && (
                  <p className="text-gray-400 mt-2 text-base sm:text-lg leading-relaxed max-w-lg">
                    {exp.description}
                  </p>
                )}
                <p className="text-sm sm:text-base text-gray-700 mt-2 sm:mt-3">{exp.period}</p>
              </div>
              <span className="text-orange-500 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2">
                <ArrowUpRight size={24} strokeWidth={2} />
              </span>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 max-w-2xl">
        <button
          onClick={() => setOtherOpen(!otherOpen)}
          className="w-full flex items-center justify-between group cursor-pointer"
        >
          <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider font-medium group-hover:text-gray-400 transition-colors">
            Other Experience
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">
              See more
            </span>
            <ChevronDown
              size={16}
              className={`text-gray-500 group-hover:text-orange-500 transition-all duration-300 ${
                otherOpen ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${
            otherOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid grid-cols-1 gap-2 sm:gap-3">
            {portfolioData.otherExperience.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] hover:bg-white/5 active:bg-white/10 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-300 truncate">{item.company}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
                <p className="text-xs text-gray-700 flex-shrink-0 ml-3">{item.period}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
