import React from 'react';
import { motion } from 'framer-motion';

const collections = [
    {
        id: 1,
        name: 'Bridal Collection',
        description: 'Exquisite pieces for your special day',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Diamond Solitaires',
        description: 'Timeless beauty in every cut',
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Gold Heritage',
        description: 'Traditional craftsmanship meets modern design',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Gemstone Series',
        description: 'Vibrant colors of nature',
        image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1974&auto=format&fit=crop'
    }
];

const CollectionCard = ({ collection }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group relative h-[400px] w-full overflow-hidden rounded-2xl cursor-pointer"
        >
            <img
                src={collection.image}
                alt={collection.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-serif text-white mb-2">{collection.name}</h3>
                <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {collection.description}
                </p>
            </div>

            {/* Border Glow */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-DEFAULT/50 rounded-2xl transition-colors duration-300 pointer-events-none" />
        </motion.div>
    );
};

const FeaturedCollections = () => {
    return (
        <section id="collections" className="py-20 px-6 bg-ivory">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-obsidian mb-4">Curated Collections</h2>
                    <div className="w-24 h-1 bg-gold-DEFAULT mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {collections.map((collection) => (
                        <CollectionCard key={collection.id} collection={collection} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedCollections;
