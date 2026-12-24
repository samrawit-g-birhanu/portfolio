import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Skills() {
  const [showAll, setShowAll] = useState(false);
  const visibleSkills = showAll
    ? portfolioData.skills
    : portfolioData.skills.slice(0, portfolioData.skillsInitialCount);
  const hiddenCount = portfolioData.skills.length - portfolioData.skillsInitialCount;

  return (
    <section id="section-5" className="py-16 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase leading-none">
        Technical
      </h2>
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase text-gray-700 mb-8 sm:mb-14 leading-none">
        Skills
      </h2>

      <div className="max-w-2xl relative">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2 group cursor-pointer p-1.5 sm:p-2 rounded-lg hover:bg-white/5 active:bg-white/10 transition-colors"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-portfolio-card rounded-md sm:rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-orange-500/20 rounded" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium group-hover:text-orange-500 transition-colors break-words leading-tight truncate">
                  {skill.name}
                </p>
                <p className="text-[10px] sm:text-xs text-gray-500">{skill.category}</p>
              </div>
            </div>
          ))}
        </div>

        {!showAll && hiddenCount > 0 && (
          <>
            <div className="relative mt-2 sm:mt-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 blur-sm opacity-40 pointer-events-none">
                {portfolioData.skills
                  .slice(portfolioData.skillsInitialCount, portfolioData.skillsInitialCount + 2)
                  .map((skill) => (
                    <div key={skill.name} className="flex items-center gap-2 p-1.5 sm:p-2 rounded-lg">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-portfolio-card rounded-md sm:rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="w-3 h-3 sm:w-4 sm:h-4 bg-orange-500/20 rounded" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium break-words leading-tight truncate">
                          {skill.name}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-500">{skill.category}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <button
              onClick={() => setShowAll(true)}
              className="mt-6 flex items-center gap-2 mx-auto px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 active:bg-white/15 transition-all duration-200 group relative z-10"
            >
              <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                See all {hiddenCount} more
              </span>
              <ChevronDown
                size={16}
                className="text-gray-400 group-hover:text-orange-500 transition-all duration-300"
              />
            </button>
          </>
        )}

        {showAll && (
          <button
            onClick={() => setShowAll(false)}
            className="mt-6 flex items-center gap-2 mx-auto px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 active:bg-white/15 transition-all duration-200 group relative z-10"
          >
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
              Show less
            </span>
            <ChevronDown
              size={16}
              className={`text-gray-400 group-hover:text-orange-500 transition-all duration-300 rotate-180`}
            />
          </button>
        )}
      </div>
    </section>
  );
}
