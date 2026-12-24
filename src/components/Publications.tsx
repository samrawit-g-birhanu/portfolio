import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Publications() {
  return (
    <section id="section-4" className="py-16 sm:py-28 ml-0 sm:ml-4 lg:ml-8">
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase leading-none">
        Research &amp;
      </h2>
      <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-black uppercase text-gray-700 mb-8 sm:mb-14 leading-none">
        Publications
      </h2>

      <div className="space-y-6 sm:space-y-8 max-w-2xl">
        {portfolioData.publications.map((pub) => {
          const content = (
            <>
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                    <span
                      className={`text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full ${
                        pub.status === 'published'
                          ? 'bg-green-500/10 text-green-500'
                          : 'bg-yellow-500/10 text-yellow-500'
                      }`}
                    >
                      {pub.status === 'published' ? 'Published' : 'In Progress'}
                    </span>
                    <span className="text-[10px] sm:text-xs text-gray-500">{pub.type}</span>
                  </div>
                  <h3
                    className={`text-lg sm:text-xl font-bold ${
                      pub.link ? 'group-hover:text-orange-500 transition-colors' : ''
                    }`}
                  >
                    {pub.title}
                  </h3>
                  <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
                    {pub.description}
                  </p>
                  {pub.advisor && (
                    <p className="text-gray-500 mt-2 text-xs sm:text-sm">Advisor: {pub.advisor}</p>
                  )}
                </div>
                {pub.link && (
                  <span className="text-orange-500 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2">
                    <ArrowUpRight size={24} strokeWidth={2} />
                  </span>
                )}
              </div>
            </>
          );

          if (pub.link) {
            return (
              <a
                key={pub.title}
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group active:bg-white/5 rounded-lg transition-colors -mx-2 px-2"
              >
                {content}
              </a>
            );
          }

          return (
            <div key={pub.title} className="group py-3 sm:py-4">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
