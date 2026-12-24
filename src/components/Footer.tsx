import { Heart } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Footer() {
  return (
    <footer className="w-full pt-4 pb-6">
      <p className="text-xs text-gray-500 flex items-center justify-center gap-1.5">
        <span>© {portfolioData.footerYear}</span>
        <span className="text-gray-600">·</span>
        <span>Made with</span>
        <Heart size={14} className="text-red-500 animate-pulse-slow" fill="currentColor" />
        <span>{portfolioData.footerLocation}</span>
      </p>
    </footer>
  );
}
