import React from 'react';
import { motion } from 'framer-motion';

const occasions = [
    {
        id: 1,
        title: 'Wedding',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
        size: 'col-span-1 md:col-span-2 row-span-2'
    },
    {
        id: 2,
        title: 'Gifting',
        image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1974&auto=format&fit=crop',
        size: 'col-span-1 md:col-span-1 row-span-1'
    },
    {
        id: 3,
        title: 'Festive',
        image: 'https://images.unsplash.com/photo-1576014131795-d44019922e96?q=80&w=2070&auto=format&fit=crop',
        size: 'col-span-1 md:col-span-1 row-span-1'
    },
    {
        id: 4,
        title: 'Everyday Luxury',
        image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1987&auto=format&fit=crop',
        size: 'col-span-1 md:col-span-2 row-span-1'
    }
];

const OccasionCard = ({ occasion }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className={`relative group overflow-hidden rounded-2xl cursor-pointer ${occasion.size} min-h-[250px]`}
        >
            <img
                src={occasion.image}
                alt={occasion.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />

            {/* Spotlight Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-DEFAULT/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />

            <div className="absolute inset-0 flex items-center justify-center">
                <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="text-3xl md:text-4xl font-serif text-white font-bold tracking-wide group-hover:-translate-y-2 transition-transform duration-300"
                >
                    {occasion.title}
                </motion.h3>
            </div>
        </motion.div>
    );
};

const ShopByOccasion = () => {
    return (
        <section className="py-20 px-6 bg-ivory">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-serif text-obsidian mb-4">Shop By Occasion</h2>
                    <p className="text-ash text-lg">Find the perfect piece for every moment.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                    {occasions.map((occasion) => (
                        <OccasionCard key={occasion.id} occasion={occasion} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopByOccasion;
