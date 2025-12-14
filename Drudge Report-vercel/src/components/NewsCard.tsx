import { ExternalLink, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NewsCardProps {
  headline: string;
  snippet: string;
  imageUrl?: string;
  url: string;
  isExternal?: boolean;
  timestamp?: string;
  isTrending?: boolean;
}

export function NewsCard({ 
  headline, 
  snippet, 
  imageUrl, 
  url, 
  isExternal = true,
  timestamp,
  isTrending = false
}: NewsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md hover:border-[#0055aa] transition-all cursor-pointer group">
      <a href={url} target={isExternal ? '_blank' : '_self'} rel="noopener noreferrer" className="block">
        <div className="flex flex-col sm:flex-row">
          {/* Thumbnail */}
          {imageUrl && (
            <div className="relative flex-shrink-0 w-full sm:w-32 md:w-40 aspect-[16/10] sm:aspect-square bg-gray-100 overflow-hidden">
              <ImageWithFallback
                src={imageUrl}
                alt={headline}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {isTrending && (
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                  <TrendingUp size={12} />
                  Hot
                </div>
              )}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 p-4">
            <div className="flex items-start gap-2">
              <h3 className="flex-1 text-[#222222] group-hover:text-[#0055aa] transition-colors leading-snug">
                {headline}
              </h3>
              {isExternal && (
                <ExternalLink className="flex-shrink-0 text-gray-400 group-hover:text-[#0055aa] transition-colors opacity-0 group-hover:opacity-100 mt-1" size={16} />
              )}
            </div>
            <p className="mt-2 text-gray-600 line-clamp-2">
              {snippet}
            </p>
            {timestamp && (
              <div className="mt-2 text-gray-400 text-sm">
                {timestamp}
              </div>
            )}
          </div>
        </div>
      </a>
    </div>
  );
}
