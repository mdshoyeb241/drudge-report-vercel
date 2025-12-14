import { ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroSectionProps {
  headline: string;
  excerpt: string;
  imageUrl: string;
  url: string;
  isExternal?: boolean;
}

export function HeroSection({ headline, excerpt, imageUrl, url, isExternal = true }: HeroSectionProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <a href={url} target={isExternal ? '_blank' : '_self'} rel="noopener noreferrer" className="block">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="relative overflow-hidden bg-gray-100 aspect-[16/10] md:aspect-auto">
            <ImageWithFallback
              src={imageUrl}
              alt={headline}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="flex items-start gap-2">
              <h2 className="flex-1 text-[#222222] group-hover:text-[#0055aa] transition-colors">
                {headline}
              </h2>
              {isExternal && (
                <ExternalLink className="flex-shrink-0 text-gray-400 group-hover:text-[#0055aa] transition-colors mt-1" size={20} />
              )}
            </div>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {excerpt}
            </p>
            <div className="mt-4 text-gray-400 text-sm">
              Featured Story
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
