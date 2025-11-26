import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-obsidian text-ivory pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-serif font-bold text-gold-DEFAULT">Photo Studio</h2>
                        <p className="text-white/60 leading-relaxed">
                            Crafting timeless elegance since 1985. We believe in the power of beauty to transform moments into memories.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold-DEFAULT hover:text-gold-DEFAULT hover:scale-110 transition-all duration-300"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-white">Quick Links</h3>
                        <ul className="space-y-4">
                            {['Home', 'Collections', 'Best Sellers', 'About Us', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-white/60 hover:text-gold-DEFAULT transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-white">Customer Service</h3>
                        <ul className="space-y-4">
                            {['Shipping Policy', 'Returns & Exchanges', 'Warranty', 'FAQ', 'Track Order'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-white/60 hover:text-gold-DEFAULT transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-serif font-semibold mb-6 text-white">Newsletter</h3>
                        <p className="text-white/60 mb-6">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="relative group">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-transparent border-b border-white/20 py-3 pr-10 outline-none text-white placeholder-white/40 focus:border-gold-DEFAULT transition-colors"
                            />
                            <button
                                type="submit"
                                className="absolute right-0 top-1/2 -translate-y-1/2 text-white/60 hover:text-gold-DEFAULT transition-colors"
                            >
                                <ArrowRight size={20} />
                            </button>
                            <div className="absolute bottom-0 left-0 w-0 h-px bg-gold-DEFAULT transition-all duration-500 group-focus-within:w-full" />
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
                    <p>&copy; {new Date().getFullYear()} Photo Studio. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
