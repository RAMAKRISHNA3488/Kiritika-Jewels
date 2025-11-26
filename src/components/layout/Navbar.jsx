import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Collections', href: '#collections' },
        { name: 'Best Sellers', href: '#bestsellers' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
                    }`}
            >
                <div className="container mx-auto px-6 flex justify-between items-center">
                    {/* Logo */}
                    <a href="#" className="text-2xl font-serif font-bold text-gold-DEFAULT tracking-wider">
                        Kiritika Jewels
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-obsidian hover:text-gold-DEFAULT transition-colors relative group font-medium"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-DEFAULT transition-all group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-6 text-obsidian">
                        <button className="hover:text-gold-DEFAULT transition-colors" aria-label="Search">
                            <Search size={20} />
                        </button>
                        <button className="hover:text-gold-DEFAULT transition-colors" aria-label="Wishlist">
                            <Heart size={20} />
                        </button>
                        <button className="hover:text-gold-DEFAULT transition-colors relative" aria-label="Cart">
                            <ShoppingBag size={20} />
                            <span className="absolute -top-2 -right-2 bg-gold-DEFAULT text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">0</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-obsidian"
                        onClick={() => setIsMobileMenuOpen(true)}
                        aria-label="Open Menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-[300px] bg-ivory z-50 shadow-2xl p-8 flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <span className="text-xl font-serif font-bold text-gold-DEFAULT">Menu</span>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-obsidian" aria-label="Close Menu">
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="flex flex-col space-y-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-xl text-obsidian font-serif hover:text-gold-DEFAULT transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>
                            <div className="mt-auto flex justify-center space-x-8 pt-8 border-t border-champagne">
                                <button className="hover:text-gold-DEFAULT transition-colors" aria-label="Search">
                                    <Search size={24} />
                                </button>
                                <button className="hover:text-gold-DEFAULT transition-colors" aria-label="Wishlist">
                                    <Heart size={24} />
                                </button>
                                <button className="hover:text-gold-DEFAULT transition-colors" aria-label="Cart">
                                    <ShoppingBag size={24} />
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
