import { Mail, Shield, MapPin, Eye } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white mb-4">DRUDGE REPORT</h3>
            <p className="text-sm leading-relaxed">
              Your source for breaking news, headlines, and aggregated stories from around the web. 
              Updated continuously throughout the day.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <Mail size={14} />
                  Send News Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <Shield size={14} />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
                  <MapPin size={14} />
                  California Notice
                </a>
              </li>
            </ul>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-white mb-4">Site Statistics</h3>
            <div className="flex items-center gap-2 text-sm">
              <Eye size={14} />
              <span>Today's visits: <span className="text-white">2,847,391</span></span>
            </div>
            <div className="mt-4 text-xs text-gray-500">
              © {new Date().getFullYear()} Drudge Report. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
