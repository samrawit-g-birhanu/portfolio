import { ArrowUpRight, Download, Layers } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Hero() {
  return (
    <section id="section-0" className="min-h-[70vh] sm:min-h-[85vh]">
      <div className="space-y-8 sm:space-y-10 ml-0 sm:ml-4 lg:ml-8">
        <div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[100px] font-black tracking-normal uppercase leading-[100%] antialiased">
            {portfolioData.heroTitle}
          </h1>
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[100px] font-black tracking-normal uppercase leading-[100%] antialiased text-white/20">
            {portfolioData.heroSubtitle}
          </h1>
        </div>

        <p className="text-gray-400 text-lg sm:text-xl max-w-lg leading-relaxed">
          {portfolioData.heroDescription}
        </p>

        <div className="flex flex-wrap items-start gap-8 sm:gap-12 lg:gap-16 pt-4 sm:pt-6">
          {portfolioData.stats.map((stat) => (
            <div key={stat.labelTop} className="min-w-[80px]">
              <p className="text-4xl sm:text-5xl md:text-6xl font-black">{stat.value}</p>
              <div className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider mt-2 font-medium">
                <p>{stat.labelTop}</p>
                <p>{stat.labelBottom}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 pt-6 sm:pt-10 max-w-2xl">
          <a
            href="#section-1"
            className="bg-orange-500 rounded-2xl sm:rounded-3xl p-5 sm:p-8 cursor-pointer hover:bg-orange-600 active:bg-orange-700 transition-colors relative overflow-hidden block group"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 border border-white/30 rounded-lg sm:rounded-xl flex items-center justify-center mb-10 sm:mb-16">
              <Layers size={20} strokeWidth={1.5} className="text-white sm:hidden" />
              <Layers size={24} strokeWidth={1.5} className="text-white hidden sm:block" />
            </div>
            <p className="text-white font-bold text-sm sm:text-base uppercase tracking-wide">View Projects</p>
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <svg className="w-full h-full" preserveAspectRatio="none">
                <path d="M0 120 L50 80 L100 120 L150 80 L200 120 L250 80 L300 120" stroke="white" strokeWidth="2" fill="none" />
                <path d="M0 150 L50 110 L100 150 L150 110 L200 150 L250 110 L300 150" stroke="white" strokeWidth="2" fill="none" />
              </svg>
            </div>
          </a>

          <div className="bg-lime-400 rounded-2xl sm:rounded-3xl p-5 sm:p-8 cursor-pointer hover:brightness-110 active:brightness-95 transition-all relative overflow-hidden group">
            <div className="flex items-center justify-between mb-10 sm:mb-16">
              <div className="w-8 h-8 sm:w-10 sm:h-10 border border-gray-800/30 rounded-lg sm:rounded-xl flex items-center justify-center">
                <ArrowUpRight size={20} strokeWidth={1.5} className="text-gray-800 sm:hidden" />
                <ArrowUpRight size={24} strokeWidth={1.5} className="text-gray-800 hidden sm:block" />
              </div>
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800/10 hover:bg-gray-800/20 active:bg-gray-800/30 rounded-lg sm:rounded-xl flex items-center justify-center transition-colors z-10"
                title="Download Resume"
              >
                <Download size={18} strokeWidth={1.5} className="text-gray-800 sm:hidden" />
                <Download size={20} strokeWidth={1.5} className="text-gray-800 hidden sm:block" />
              </a>
            </div>
            <a
              href={portfolioData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-0"
              aria-label="View Resume"
            />
            <p className="text-gray-800 font-bold text-sm sm:text-base uppercase tracking-wide pointer-events-none">
              View Resume
            </p>
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <svg className="w-full h-full">
                <line x1="40" y1="0" x2="40" y2="300" stroke="#333" strokeWidth="2" />
                <line x1="80" y1="0" x2="80" y2="300" stroke="#333" strokeWidth="2" />
                <line x1="120" y1="0" x2="120" y2="300" stroke="#333" strokeWidth="2" />
                <line x1="160" y1="0" x2="160" y2="300" stroke="#333" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
