import React from 'react';
import { motion } from 'framer-motion';
import { useModal } from '../context/ModalContext';

const CTA = () => {
    const { openSignup } = useModal();
    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background Radial Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse-slow"></div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-16">
                <div className="max-w-5xl mx-auto glass-dark p-8 md:p-24 rounded-3xl md:rounded-[3rem] border-2 border-blue-500/20 relative overflow-hidden text-center shadow-2xl">
                    {/* Inner Glow Effect */}
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full"></div>
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full"></div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Start Automating Today
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            Join 2,000+ teams who have leveled up their productivity with FlowSync.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <motion.button
                                onClick={openSignup}
                                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(37, 99, 235, 0.4)' }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                            >
                                Create Your Free Account
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-slate-900/50 border border-white/10 text-white px-10 py-4 rounded-full font-bold text-lg transition-all"
                            >
                                View Documentation
                            </motion.button>
                        </div>

                        <p className="text-xs text-gray-500 mt-10 font-medium tracking-wide">
                            No credit card required. 14-day free trial.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
