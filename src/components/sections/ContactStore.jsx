import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const ContactStore = () => {
    return (
        <section id="contact" className="py-20 bg-pearl/30">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12 rounded-3xl overflow-hidden bg-white shadow-xl">
                    {/* Map Side */}
                    <div className="w-full lg:w-1/2 relative min-h-[400px] bg-champagne/20">
                        {/* Placeholder Map Image */}
                        <img
                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                            alt="Store Location"
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="relative"
                            >
                                <MapPin size={48} className="text-gold-DEFAULT fill-gold-DEFAULT text-shadow-lg drop-shadow-2xl" />
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-2 bg-black/20 blur-sm rounded-full" />
                            </motion.div>
                        </div>

                        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg max-w-xs">
                            <h4 className="font-serif font-bold text-obsidian text-lg">Flagship Store</h4>
                            <p className="text-ash text-sm mt-1">123 Luxury Avenue, Gold District, NY 10012</p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="w-full lg:w-1/2 p-8 md:p-12">
                        <h2 className="text-3xl md:text-4xl font-serif text-obsidian mb-6">Get in Touch</h2>
                        <p className="text-ash mb-8">Visit our showroom or send us a message for custom inquiries.</p>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-obsidian">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full px-4 py-3 rounded-lg bg-pearl/30 border border-champagne focus:border-gold-DEFAULT focus:ring-1 focus:ring-gold-DEFAULT outline-none transition-all"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-obsidian">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full px-4 py-3 rounded-lg bg-pearl/30 border border-champagne focus:border-gold-DEFAULT focus:ring-1 focus:ring-gold-DEFAULT outline-none transition-all"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-obsidian">Message</label>
                                <textarea
                                    id="message"
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg bg-pearl/30 border border-champagne focus:border-gold-DEFAULT focus:ring-1 focus:ring-gold-DEFAULT outline-none transition-all resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 pt-4">
                                <button type="submit" className="flex-1 bg-obsidian text-white py-3 rounded-lg font-medium hover:bg-charcoal transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
                                    Send Message
                                </button>
                                <button type="button" className="flex-1 bg-[#25D366] text-white py-3 rounded-lg font-medium hover:bg-[#128C7E] transition-colors shadow-lg flex items-center justify-center gap-2">
                                    <MessageCircle size={20} />
                                    WhatsApp Order
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactStore;
