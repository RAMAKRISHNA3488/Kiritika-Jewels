import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Gem, RefreshCw, Sparkles } from 'lucide-react';

const badges = [
    {
        id: 1,
        icon: <Gem size={32} />,
        title: 'Hallmarked Purity',
        description: 'Certified 100% pure gold and authentic gemstones.'
    },
    {
        id: 2,
        icon: <ShieldCheck size={32} />,
        title: 'Certified Diamonds',
        description: 'Every diamond comes with an IGI or GIA certificate.'
    },
    {
        id: 3,
        icon: <RefreshCw size={32} />,
        title: 'Lifetime Buyback',
        description: 'Exchange or upgrade your jewellery at any time.'
    },
    {
        id: 4,
        icon: <Sparkles size={32} />,
        title: 'Free Cleaning',
        description: 'Complimentary professional cleaning for life.'
    }
];

const Badge = ({ badge }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gold-light/30 group"
        >
            <div className="mb-4 text-gold-DEFAULT p-4 bg-pearl rounded-full group-hover:bg-gold-DEFAULT group-hover:text-white transition-colors duration-300">
                {badge.icon}
            </div>
            <h3 className="text-lg font-serif font-semibold text-obsidian mb-2">{badge.title}</h3>
            <p className="text-sm text-ash">{badge.description}</p>

            {/* Tooltip-like effect on hover (optional enhancement) */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-obsidian text-white text-xs py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                Learn More
                <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-obsidian rotate-45" />
            </div>
        </motion.div>
    );
};

const TrustBadges = () => {
    return (
        <section className="py-16 bg-pearl/50">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {badges.map((badge) => (
                        <Badge key={badge.id} badge={badge} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustBadges;
