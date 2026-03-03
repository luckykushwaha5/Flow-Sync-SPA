import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
    {
        text: "“FlowSync has completely transformed how our engineering team manages releases. The AI automation is a game changer.”",
        author: "Sarah Jenkins",
        role: "CTO at TechFlow",
    },
    {
        text: "“The level of insight we get from the dashboard is incredible. We’ve saved over 40 hours a week on reporting alone.”",
        author: "Marcus Thorne",
        role: "Founder of GrowthLab",
    },
    {
        text: "“Cleanest UI I've ever used for enterprise software. Our team actually enjoys using FlowSync every day.”",
        author: "Elena Rodriguez",
        role: "VP Operations at Skynet",
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="section-padding bg-slate-900/60">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Loved by Innovative Founders
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="glass p-8 border-white/5 flex flex-col justify-between"
                        >
                            <p className="text-lg italic text-gray-300 leading-relaxed mb-8">
                                {t.text}
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                                    {/* Placeholder for Profile image */}
                                    <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-xs font-bold text-blue-400">
                                        {t.author.split(' ').map(n => n[0]).join('')}
                                    </div>
                                </div>
                                <div>
                                    <p className="font-bold text-white">{t.author}</p>
                                    <p className="text-xs text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
