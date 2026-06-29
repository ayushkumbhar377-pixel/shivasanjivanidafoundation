import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-gray-300 py-16 border-t border-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">
                Shivsanjivani Dnyan Foundation
              </h3>
              <p className="text-sm text-brand-300 italic">
                "Knowledge Inspires Change, Service Builds Society."
              </p>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Dedicated to empowering communities through education, healthcare, environmental conservation, and social welfare.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Vision & Mission', path: '/about' },
                { name: 'Our Programs', path: '/activities' },
                { name: 'Board of Directors', path: '/team' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-sm hover:text-brand-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                <div className="text-sm leading-relaxed">
                  <strong>Registered Office:</strong><br />
                  House No. 2, A/P Jinti, Karad,<br />
                  Jinti (Ond), Satara,<br />
                  Karad, Maharashtra – 415111, India<br />
                  <span className="text-gray-500 text-xs mt-1 block">ROC Pune</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-400 shrink-0" />
                <a href="mailto:sachin_kumbhar@yahoo.co.in" className="text-sm hover:text-brand-400 transition-colors">
                  sachin_kumbhar@yahoo.co.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                <a href="tel:+919766661725" className="text-sm hover:text-brand-400 transition-colors">
                  +91 9766661725
                </a>
              </li>
            </ul>
            
            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10"
              >
                <Heart className="w-4 h-4 text-brand-400" />
                Support Our Mission
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Shivsanjivani Dnyan Foundation. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-600 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500/70" /> for the community.
          </p>
        </div>
      </div>
    </footer>
  );
}
