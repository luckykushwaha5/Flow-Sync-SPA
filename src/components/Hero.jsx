import React from 'react';
import { motion } from 'framer-motion';
import { HiArrowSmRight, HiPlay, HiOutlineArrowRight } from 'react-icons/hi';
import { useModal } from '../context/ModalContext';

const Hero = () => {
    const { openSignup } = useModal();
    return (
        <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden my-12 md:my-28">
            {/* Background Radial Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full -z-10 animate-pulse-slow"></div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-16 grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column: Text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col gap-6"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold w-fit mx-auto lg:mx-0">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                        NOW WITH AI-POWERED INSIGHTS
                    </div>

                    <h1 className="text-4xl md:text-7xl font-bold text-white leading-[1.1] text-center lg:text-left">
                        Automate Your <br />
                        <span className="gradient-text">Workflow</span> with AI
                    </h1>

                    <p className="text-lg text-gray-400 max-w-lg leading-relaxed text-center lg:text-left mx-auto lg:mx-0">
                        Experience the future of productivity. FlowSync connects your entire tech stack and automates complex operations with a high-fidelity AI engine.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
                        <motion.button
                            onClick={openSignup}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg w-full sm:w-auto flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(37,99,235,0.3)]"
                        >
                            Start Free Trial
                            <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                        <button className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-lg w-full sm:w-auto hover:bg-white/10 transition-all flex items-center justify-center">
                            Book Demo
                        </button>
                    </div>

                    <div className="flex items-center gap-4 mt-8 justify-center lg:justify-start">
                        <div className="flex -space-x-3 items-center">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden shadow-lg">
                                    <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-gray-500 font-medium">
                            Trusted by 2,000+ modern teams
                        </p>
                    </div>
                </motion.div>

                {/* Right Column: Dashboard Mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="relative lg:scale-115"
                >
                    <div className="glass p-1.5 relative overflow-hidden group shadow-2xl">
                        {/* Dashboard Mockup Content */}
                        <div className="bg-slate-900/50 rounded-xl overflow-hidden aspect-[16/10] relative">
                            {/* Browser Tabs Bar */}
                            <div className="h-8 md:h-10 bg-slate-800/50 flex items-center px-4 md:px-6 gap-2 border-b border-white/5">
                                <div className="flex gap-1.5">
                                    <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/40"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500/40"></div>
                                </div>
                            </div>

                            {/* Mockup Body */}
                            <div className="p-3 md:p-6 grid grid-cols-2 gap-3 md:gap-4 h-full">
                                <div className="space-y-3 md:space-y-4">
                                    <div className="h-20 md:h-24 glass flex flex-col justify-center px-4 md:px-6">
                                        <span className="text-blue-400 font-bold text-lg md:text-2xl">+94%</span>
                                        <span className="text-[10px] md:text-xs text-gray-500">Efficiency</span>
                                    </div>
                                    <div className="h-20 md:h-24 glass flex flex-col justify-center px-4 md:px-6">
                                        <span className="text-white font-bold text-lg md:text-2xl">2.4M</span>
                                        <span className="text-[10px] md:text-xs text-gray-500">Tokens</span>
                                    </div>
                                </div>
                                <div className="space-y-3 md:space-y-4">
                                    <div className="h-28 md:h-32 glass border-blue-500/50 flex flex-col justify-center px-4 md:px-5 relative overflow-hidden gap-1">
                                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-[8px] md:text-[10px] font-bold border border-green-500/10 w-fit">
                                            <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                            ACTIVE
                                        </div>
                                        <span className="text-white font-bold text-sm md:text-2xl leading-tight">Automation</span>
                                        <span className="text-[8px] md:text-xs text-gray-400">System Core</span>
                                    </div>
                                    <div className="flex-grow glass flex flex-col justify-end p-4">
                                        <div className="flex items-end gap-1 h-32">
                                            {[40, 70, 45, 90, 65, 80].map((h, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ height: 0 }}
                                                    animate={{ height: `${h}%` }}
                                                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.8 }}
                                                    className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-sm"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Animation Wrapper */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 pointer-events-none"
                        />
                    </div>

                    {/* Accent Glows */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 blur-[60px] rounded-full -z-10"></div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/20 blur-[60px] rounded-full -z-10"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
