import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsCard } from './components/NewsCard';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';

interface NewsItem {
  id: string;
  headline: string;
  snippet: string;
  imageUrl?: string;
  url: string;
  category: string;
  timestamp?: string;
  isTrending?: boolean;
  isExternal?: boolean;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Mock news data
  const heroStory = {
    headline: "Congressional Leaders Announce Historic Bipartisan Agreement on Infrastructure Bill",
    excerpt: "After months of intense negotiations, both parties reach consensus on sweeping $1.2 trillion package that promises to reshape American infrastructure for decades to come.",
    imageUrl: "https://images.unsplash.com/photo-1740645580404-3a58c3b98182?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmVha2luZyUyMG5ld3MlMjBwb2xpdGljc3xlbnwxfHx8fDE3NjM0ODc4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    url: "https://www.reuters.com/world/us/",
    isExternal: true
  };

  const newsItems: NewsItem[] = [
    // World News
    {
      id: "1",
      headline: "G20 Summit Concludes with Climate Action Commitments",
      snippet: "World leaders pledge unprecedented cooperation on carbon reduction targets and renewable energy investments.",
      imageUrl: "https://images.unsplash.com/photo-1609868714484-2b2556006301?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMGdsb2JlJTIwaW50ZXJuYXRpb25hbHxlbnwxfHx8fDE3NjM0ODc4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      url: "https://www.bbc.com/news/world",
      category: "World",
      timestamp: "2 hours ago",
      isTrending: true
    },
    {
      id: "2",
      headline: "European Markets Rally on Positive Economic Data",
      snippet: "Major indices surge as manufacturing reports exceed expectations across the continent.",
      url: "https://www.ft.com/world",
      category: "World",
      timestamp: "3 hours ago"
    },
    {
      id: "3",
      headline: "UN Security Council Convenes Emergency Session",
      snippet: "Members gather to address escalating tensions in disputed border region.",
      url: "https://www.aljazeera.com/news/",
      category: "World",
      timestamp: "5 hours ago"
    },
    {
      id: "4",
      headline: "Asian Trade Alliance Announces New Partnership Framework",
      snippet: "Historic agreement aims to reduce tariffs and boost regional economic cooperation.",
      imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGZpbmFuY2V8ZW58MXx8fHwxNzYzNDI3NjkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      url: "https://www.reuters.com/world/asia-pacific/",
      category: "World",
      timestamp: "6 hours ago"
    },

    // US News
    {
      id: "5",
      headline: "Senate Confirms Three Federal Judge Appointments",
      snippet: "Bipartisan vote approves nominees to fill long-vacant positions on federal bench.",
      imageUrl: "https://images.unsplash.com/photo-1691776153004-42820bee0322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml0ZWQlMjBzdGF0ZXMlMjBjYXBpdG9sfGVufDF8fHx8MTc2MzQ4NzgxMHww&ixlib=rb-4.1.0&q=80&w=1080",
      url: "https://www.washingtonpost.com/politics/",
      category: "US",
      timestamp: "1 hour ago",
      isTrending: true
    },
    {
      id: "6",
      headline: "Federal Reserve Signals Potential Interest Rate Adjustment",
      snippet: "Central bank officials hint at policy changes in response to latest inflation data.",
      url: "https://www.wsj.com/economy",
      category: "US",
      timestamp: "4 hours ago"
    },
    {
      id: "7",
      headline: "National Guard Deployed to Support Wildfire Relief Efforts",
      snippet: "Thousands of personnel mobilized as western states battle unprecedented fire season.",
      url: "https://www.cnn.com/us",
      category: "US",
      timestamp: "5 hours ago"
    },
    {
      id: "8",
      headline: "CDC Updates Recommendations for Seasonal Health Precautions",
      snippet: "New guidelines emphasize preventive measures as winter approaches.",
      url: "https://www.npr.org/sections/health/",
      category: "US",
      timestamp: "7 hours ago"
    },

    // Politics
    {
      id: "9",
      headline: "Presidential Approval Rating Rises in Latest Poll",
      snippet: "New survey shows 5-point increase driven by strong economic performance and legislative victories.",
      url: "https://www.politico.com/",
      category: "Politics",
      timestamp: "30 min ago",
      isTrending: true
    },
    {
      id: "10",
      headline: "House Committee Advances Campaign Finance Reform Bill",
      snippet: "Legislation aims to increase transparency in political donations and close regulatory loopholes.",
      imageUrl: "https://images.unsplash.com/photo-1645626610957-2968656ace38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXdzcGFwZXIlMjBtZWRpYXxlbnwxfHx8fDE3NjM0ODc4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      url: "https://www.thehill.com/",
      category: "Politics",
      timestamp: "2 hours ago"
    },
    {
      id: "11",
      headline: "Governor's Race Heats Up in Key Swing State",
      snippet: "Latest debate draws record viewership as candidates clash on education and healthcare.",
      url: "https://www.axios.com/politics-policy",
      category: "Politics",
      timestamp: "4 hours ago"
    },
    {
      id: "12",
      headline: "Lawmakers Reach Compromise on Budget Resolution",
      snippet: "Deal avoids government shutdown, sets spending priorities through fiscal year.",
      url: "https://apnews.com/politics",
      category: "Politics",
      timestamp: "6 hours ago"
    },

    // Tech
    {
      id: "13",
      headline: "Major Tech Company Unveils Revolutionary AI Assistant",
      snippet: "New platform promises to transform how businesses handle customer service and data analysis.",
      imageUrl: "https://images.unsplash.com/photo-1642316655095-6349aa377ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwY29tcHV0ZXJ8ZW58MXx8fHwxNzYzNDc2ODcyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      url: "https://techcrunch.com/",
      category: "Tech",
      timestamp: "45 min ago",
      isTrending: true
    },
    {
      id: "14",
      headline: "Cybersecurity Experts Warn of New Ransomware Threat",
      snippet: "Sophisticated attack vector targets enterprise cloud infrastructure, prompts industry alert.",
      url: "https://www.theverge.com/tech",
      category: "Tech",
      timestamp: "3 hours ago"
    },
    {
      id: "15",
      headline: "Social Media Platform Announces Privacy Feature Updates",
      snippet: "Users gain enhanced control over data sharing and third-party app permissions.",
      url: "https://www.wired.com/category/security/",
      category: "Tech",
      timestamp: "5 hours ago"
    },
    {
      id: "16",
      headline: "Quantum Computing Breakthrough Announced by Research Team",
      snippet: "Scientists achieve significant milestone in error correction, accelerating commercial viability.",
      url: "https://arstechnica.com/",
      category: "Tech",
      timestamp: "8 hours ago"
    },

    // Trending
    {
      id: "17",
      headline: "Viral Video Sparks National Conversation on Education Reform",
      snippet: "Teacher's innovative classroom approach garners millions of views, prompts policy discussions.",
      url: "https://www.buzzfeednews.com/",
      category: "Trending",
      timestamp: "1 hour ago",
      isTrending: true
    },
    {
      id: "18",
      headline: "Celebrity Chef Opens Chain of Sustainable Restaurants",
      snippet: "Farm-to-table concept expands nationwide with focus on local sourcing and zero waste.",
      url: "https://www.eater.com/",
      category: "Trending",
      timestamp: "3 hours ago",
      isTrending: true
    },
    {
      id: "19",
      headline: "Athletic Records Shattered at International Competition",
      snippet: "Multiple world records fall as athletes push boundaries of human performance.",
      url: "https://www.espn.com/",
      category: "Trending",
      timestamp: "4 hours ago"
    },
    {
      id: "20",
      headline: "Museum Exhibit on Ancient Civilization Draws Record Crowds",
      snippet: "Rare artifacts and interactive displays captivate visitors of all ages.",
      url: "https://www.smithsonianmag.com/",
      category: "Trending",
      timestamp: "6 hours ago"
    },

    // Opinion
    {
      id: "21",
      headline: "Op-Ed: Rethinking America's Approach to Infrastructure Investment",
      snippet: "Economists argue for long-term strategic planning over short-term political considerations.",
      url: "https://www.nytimes.com/section/opinion",
      category: "Opinion",
      timestamp: "2 hours ago"
    },
    {
      id: "22",
      headline: "Column: The Future of Work in a Post-Pandemic World",
      snippet: "Business leaders and employees negotiate new norms for remote and hybrid arrangements.",
      url: "https://www.bloomberg.com/opinion",
      category: "Opinion",
      timestamp: "4 hours ago"
    },
    {
      id: "23",
      headline: "Editorial: Climate Action Requires Bipartisan Commitment",
      snippet: "Environmental challenges demand cooperation across political divides.",
      url: "https://www.theguardian.com/us-news/commentisfree",
      category: "Opinion",
      timestamp: "5 hours ago"
    },
    {
      id: "24",
      headline: "Guest Essay: Technology's Role in Preserving Democracy",
      snippet: "Digital platforms can strengthen civic engagement if designed with public interest in mind.",
      url: "https://www.theatlantic.com/ideas/",
      category: "Opinion",
      timestamp: "7 hours ago"
    }
  ];

  // Filter news items based on active category
  const filteredNews = activeCategory === 'All' 
    ? newsItems 
    : newsItems.filter(item => item.category === activeCategory);

  // Group filtered news by category
  const groupedNews = filteredNews.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, NewsItem[]>);

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <Header activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      
      {/* Main Content */}
      <main className="pt-20 pb-8">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="mb-12">
            <HeroSection {...heroStory} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* News Grid */}
            <div className="lg:col-span-2 space-y-8">
              {activeCategory === 'All' ? (
                // Show all categories with headers
                Object.entries(groupedNews).map(([category, items]) => (
                  <div key={category}>
                    <div className="flex items-center gap-3 mb-4">
                      <h2 className="text-[#003366]">{category}</h2>
                      <div className="flex-1 h-px bg-gradient-to-r from-[#003366] to-transparent"></div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {items.map((item) => (
                        <NewsCard key={item.id} {...item} />
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                // Show filtered category
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-[#003366]">{activeCategory}</h2>
                    <div className="flex-1 h-px bg-gradient-to-r from-[#003366] to-transparent"></div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {filteredNews.map((item) => (
                      <NewsCard key={item.id} {...item} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Desktop Only */}
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}