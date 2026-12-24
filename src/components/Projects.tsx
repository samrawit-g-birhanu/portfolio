import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Projects() {
  return (
    <section id="section-1" className="py-16 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase leading-none">
        Personal
      </h2>
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase text-gray-700 mb-8 sm:mb-14 leading-none">
        Projects
      </h2>

      <div className="space-y-4 sm:space-y-6 max-w-2xl">
        {portfolioData.projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-white/5 active:bg-white/10 transition-colors group"
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5">
              <div className="w-full sm:w-36 md:w-44 h-40 sm:h-24 md:h-28 rounded-lg sm:rounded-xl overflow-hidden border border-white/10 flex-shrink-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500">{project.subtitle}</p>
                  </div>
                  <span className="text-orange-500 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <ArrowUpRight size={24} strokeWidth={2} />
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex gap-1.5 sm:gap-2 mt-2 sm:mt-3 flex-wrap">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/5 rounded-full text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
