import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Eye } from 'lucide-react';

const products = [
    { id: 1, name: 'Eternal Gold Ring', price: '$1,299', rating: 4.9, image: 'https://images.unsplash.com/photo-1603561591411-cd76b6805514?q=80&w=2070&auto=format&fit=crop' },
    { id: 2, name: 'Sapphire Pendant', price: '$899', rating: 4.8, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1887&auto=format&fit=crop' },
    { id: 3, name: 'Diamond Studs', price: '$2,499', rating: 5.0, image: 'https://images.unsplash.com/photo-1596944924616-b0bb12150254?q=80&w=2070&auto=format&fit=crop' },
    { id: 4, name: 'Pearl Necklace', price: '$599', rating: 4.7, image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1887&auto=format&fit=crop' },
    { id: 5, name: 'Rose Gold Bracelet', price: '$1,150', rating: 4.9, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop' },
    { id: 6, name: 'Emerald Earrings', price: '$1,800', rating: 4.8, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1887&auto=format&fit=crop' },
];

const ProductCard = ({ product }) => {
    return (
        <div className="min-w-[280px] md:min-w-[320px] bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group">
            <div className="relative h-[320px] overflow-hidden bg-pearl">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                />

                {/* Quick Actions */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                    <button className="p-3 bg-white text-obsidian rounded-full shadow-md hover:bg-gold-DEFAULT hover:text-white transition-colors" title="Quick Add">
                        <ShoppingCart size={18} />
                    </button>
                    <button className="p-3 bg-white text-obsidian rounded-full shadow-md hover:bg-gold-DEFAULT hover:text-white transition-colors" title="View Details">
                        <Eye size={18} />
                    </button>
                </div>
            </div>

            <div className="p-6 text-center">
                <h3 className="text-xl font-serif text-obsidian mb-2">{product.name}</h3>
                <div className="flex justify-center items-center gap-1 mb-3 text-gold-DEFAULT">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                    ))}
                    <span className="text-ash text-xs ml-1">({product.rating})</span>
                </div>
                <p className="text-lg font-medium text-ash">{product.price}</p>
            </div>
        </div>
    );
};

const BestSellers = () => {
    const carouselRef = useRef(null);

    return (
        <section id="bestsellers" className="py-20 bg-pearl/30">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif text-obsidian mb-2">Signature Pieces</h2>
                        <p className="text-ash">Loved by our customers, crafted for you.</p>
                    </div>
                    <div className="hidden md:flex gap-2">
                        {/* Custom Navigation Buttons could go here */}
                    </div>
                </div>

                {/* Carousel Container */}
                <div className="overflow-x-auto pb-8 hide-scrollbar" ref={carouselRef}>
                    <div className="flex gap-6 w-max px-4">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BestSellers;
