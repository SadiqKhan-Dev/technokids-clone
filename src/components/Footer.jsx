import React from 'react';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-3xl shadow-lg shadow-cyan-500/30">
                🚀
              </div>
              <div>
                <h3 className="text-xl font-bold">TechnoKids</h3>
                <p className="text-xs text-gray-400">AI & Robotics Academy</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Building Pakistan's next generation of AI and robotics engineers through hands-on, play-based learning.
            </p>
            <div className="flex gap-3">
              {['📘', '📸', '🐦', '💼'].map((social, i) => (
                <div key={i} className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-lg transition-all duration-300 hover:bg-white/10 hover:border-cyan-500/30 cursor-pointer">
                  {social}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-300">Quick Links</h4>
            <ul className="space-y-3">
              {[
                'Program Overview',
                'AI Learning Path',
                'Student Projects',
                'Curriculum Details',
                'Instructor Guide',
                'Future Careers'
              ].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-sm text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                    <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-300">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="text-xl flex-shrink-0">📍</div>
                <div>
                  <p className="text-sm text-gray-300 font-medium">Saylani Mass IT Training</p>
                  <p className="text-xs text-gray-400">Karachi, Pakistan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-xl flex-shrink-0">📧</div>
                <div>
                  <p className="text-sm text-gray-300 font-medium">info@technokids.pk</p>
                  <p className="text-xs text-gray-400">Email us anytime</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-xl flex-shrink-0">📞</div>
                <div>
                  <p className="text-sm text-gray-300 font-medium">+92-XXX-XXXXXXX</p>
                  <p className="text-xs text-gray-400">Mon-Sat, 9AM-6PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-xl flex-shrink-0">🌐</div>
                <div>
                  <p className="text-sm text-gray-300 font-medium">www.technokids.pk</p>
                  <p className="text-xs text-gray-400">Visit our website</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enrollment Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-gray-300">Enrollment</h4>
            <div className="rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 p-6">
              <div className="text-3xl mb-3">🎓</div>
              <h5 className="text-sm font-bold text-white mb-2">Now Enrolling - Phase 1</h5>
              <p className="text-xs text-gray-400 mb-4">Ages 7-14 · No Experience Needed</p>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <span className="text-green-400">✓</span>
                  <span>36 Total Classes</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <span className="text-green-400">✓</span>
                  <span>72 Hours Learning</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <span className="text-green-400">✓</span>
                  <span>12+ Real Projects</span>
                </div>
              </div>
              <button className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30 hover:scale-105">
                Apply Now →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xs text-gray-500 text-center md:text-left">
              <p>© 2026 TechnoKids AI & Robotics Academy. All rights reserved.</p>
              <p className="mt-1">A program of Saylani Mass IT Training (SMIT) · Karachi, Pakistan</p>
            </div>
            <div className="flex gap-6 text-xs text-gray-500">
              <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors">Refund Policy</a>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-[10px] text-gray-600">
              Designed with ❤️ for Pakistan's Future · Made in Karachi by Syed Shah Meer Ali
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
