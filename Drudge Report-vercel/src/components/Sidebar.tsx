import { TrendingUp, Clock } from 'lucide-react';

interface SidebarItemProps {
  title: string;
  url: string;
  isTrending?: boolean;
  timestamp?: string;
}

function SidebarItem({ title, url, isTrending, timestamp }: SidebarItemProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors group"
    >
      <div className="flex items-start gap-2">
        {isTrending && <TrendingUp className="flex-shrink-0 text-red-600 mt-0.5" size={14} />}
        <div className="flex-1">
          <p className="text-sm text-[#003366] group-hover:text-[#0055aa] leading-snug transition-colors">
            {title}
          </p>
          {timestamp && (
            <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
              <Clock size={10} />
              {timestamp}
            </p>
          )}
        </div>
      </div>
    </a>
  );
}

export function Sidebar() {
  const trendingItems = [
    {
      title: "Breaking: Major policy announcement expected within hours",
      url: "https://www.reuters.com/",
      isTrending: true,
      timestamp: "15 min ago"
    },
    {
      title: "Markets react to unexpected economic data release",
      url: "https://www.bloomberg.com/markets",
      isTrending: true,
      timestamp: "32 min ago"
    },
    {
      title: "Exclusive interview reveals surprising details",
      url: "https://www.cbsnews.com/",
      isTrending: true,
      timestamp: "1 hour ago"
    },
    {
      title: "Investigation uncovers new evidence in ongoing case",
      url: "https://www.propublica.org/",
      timestamp: "2 hours ago"
    },
    {
      title: "Scientists announce breakthrough discovery",
      url: "https://www.nature.com/news",
      timestamp: "3 hours ago"
    },
    {
      title: "International summit concludes with historic agreement",
      url: "https://www.bbc.com/news",
      timestamp: "4 hours ago"
    },
    {
      title: "Consumer report highlights critical safety concerns",
      url: "https://www.consumerreports.org/",
      timestamp: "5 hours ago"
    },
    {
      title: "Weather patterns shift: experts warn of changes ahead",
      url: "https://www.weather.com/news",
      timestamp: "6 hours ago"
    }
  ];

  const archiveItems = [
    {
      title: "The story that changed everything: A retrospective",
      url: "https://www.newyorker.com/",
      timestamp: "Yesterday"
    },
    {
      title: "Archive: Historic moments from the past decade",
      url: "https://www.pbs.org/newshour/",
      timestamp: "2 days ago"
    },
    {
      title: "Looking back: The interview that sparked debate",
      url: "https://www.60minutes.com/",
      timestamp: "3 days ago"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Trending */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-3">
          <h2 className="flex items-center gap-2">
            <TrendingUp size={18} />
            Trending Now
          </h2>
        </div>
        <div>
          {trendingItems.map((item, index) => (
            <SidebarItem key={index} {...item} />
          ))}
        </div>
      </div>

      {/* Archives */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gray-700 text-white px-4 py-3">
          <h2 className="flex items-center gap-2">
            <Clock size={18} />
            From the Archives
          </h2>
        </div>
        <div>
          {archiveItems.map((item, index) => (
            <SidebarItem key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}