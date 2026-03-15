import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-gray-300 pt-16 pb-8 border-t-4 border-primary mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-bold text-white tracking-tight">
              The Daily <span className="text-primary">Bangladesh</span>
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              Delivering accurate, unbiased, and comprehensive news from Bangladesh and around the world since 2026.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary text-white transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary text-white transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary text-white transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary text-white transition-colors"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Sections</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/category/bangladesh" className="hover:text-primary transition-colors">Bangladesh</Link></li>
              <li><Link href="/category/international" className="hover:text-primary transition-colors">International</Link></li>
              <li><Link href="/category/politics" className="hover:text-primary transition-colors">Politics</Link></li>
              <li><Link href="/category/economy" className="hover:text-primary transition-colors">Economy</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/advertise" className="hover:text-primary transition-colors">Advertise with Us</Link></li>
              <li><Link href="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-3 text-gray-500 shrink-0" />
                <span>info@dailybangladesh.com<br/>editor@dailybangladesh.com</span>
              </li>
              <li>
                <p className="text-gray-400 mt-4 italic">
                  Head Office:<br/>
                  123 News Avenue, Kawran Bazar,<br/>
                  Dhaka 1215, Bangladesh
                </p>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} The Daily Bangladesh. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}