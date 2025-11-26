import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

const OffersBanner = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 24,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) {
                    return { ...prev, seconds: prev.seconds - 1 };
                } else if (prev.minutes > 0) {
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                } else if (prev.hours > 0) {
                    return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                }
                return prev;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="bg-obsidian text-ivory py-3 px-4 overflow-hidden"
        >
            <div className="container mx-auto flex flex-col md:flex-row justify-center items-center gap-4 text-sm md:text-base">
                <div className="flex items-center gap-2">
                    <span className="bg-gold-DEFAULT text-obsidian px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Limited Offer</span>
                    <span className="font-medium">Get 10% Off Your First Order</span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-gold-light">
                        <Clock size={16} />
                        <span className="font-mono font-bold">
                            {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                        </span>
                    </div>

                    <button className="text-gold-DEFAULT hover:text-white underline decoration-gold-DEFAULT underline-offset-4 transition-colors">
                        Shop Limited Edition
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default OffersBanner;
