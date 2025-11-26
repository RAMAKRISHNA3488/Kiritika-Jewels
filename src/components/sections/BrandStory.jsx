import React from 'react';
import { motion } from 'framer-motion';

const BrandStory = () => {
    return (
        <section id="about" className="py-20 bg-ivory overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2075&auto=format&fit=crop"
                                alt="Artisan Crafting Jewellery"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gold-DEFAULT/10 mix-blend-overlay" />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-light/20 rounded-full blur-2xl -z-10" />
                        <div className="absolute -top-6 -left-6 w-40 h-40 bg-champagne/30 rounded-full blur-2xl -z-10" />
                    </motion.div>

                    {/* Content Side */}
                    <div className="w-full md:w-1/2">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-serif text-obsidian mb-8"
                        >
                            The Art of <br />
                            <span className="text-gold-DEFAULT italic">Perfection</span>
                        </motion.h2>

                        <div className="space-y-6 text-lg text-ash font-light leading-relaxed">
                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 1 }}
                            >
                                Founded in 1985, Photo Studio began with a singular vision: to create jewellery that transcends time. Our journey started in a small atelier, where passion for gemstones met the precision of traditional craftsmanship.
                            </motion.p>

                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 1 }}
                            >
                                Every piece tells a story. We source the finest ethically mined diamonds and precious metals, ensuring that beauty never comes at a cost to our planet. Our master artisans dedicate countless hours to hand-finishing each curve and setting.
                            </motion.p>

                            <motion.p
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6, duration: 1 }}
                            >
                                We believe that luxury is personal. It’s not just about the carat or the clarity, but the feeling of wearing something truly unique—a legacy to be cherished and passed down through generations.
                            </motion.p>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                            className="mt-10"
                        >
                            <button className="text-obsidian border-b border-gold-DEFAULT pb-1 hover:text-gold-DEFAULT transition-colors font-medium">
                                Read Our Full Story
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
