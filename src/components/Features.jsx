import React from 'react';
import { motion } from 'framer-motion';
import {
    HiOutlineLightningBolt,
    HiOutlineChartBar,
    HiOutlineCube,
    HiOutlineUsers,
    HiOutlineTerminal,
    HiOutlineShieldCheck
} from 'react-icons/hi';

const features = [
    {
        title: 'AI Task Automation',
        description: 'Automate repetitive tasks with natural language processing and advanced LLMs.',
        icon: <HiOutlineLightningBolt size={24} className="text-blue-400" />,
    },
    {
        title: 'Real-Time Analytics',
        description: 'Monitor your performance with live data visualization and predictive modeling.',
        icon: <HiOutlineChartBar size={24} className="text-purple-400" />,
    },
    {
        title: 'Smart Integrations',
        description: 'Connect with over 1,000+ apps seamlessly with our native connector marketplace.',
        icon: <HiOutlineCube size={24} className="text-blue-400" />,
    },
    {
        title: 'Team Collaboration',
        description: 'Work together in real-time with granular permissions and team-wide automation sharing.',
        icon: <HiOutlineUsers size={24} className="text-purple-400" />,
    },
    {
        title: 'API Access',
        description: 'Build custom solutions on top of our enterprise-grade developer API with zero downtime.',
        icon: <HiOutlineTerminal size={24} className="text-blue-400" />,
    },
    {
        title: 'Enterprise Security',
        description: 'Bank-grade encryption, SOC2 Type II compliance, and global data privacy standards.',
        icon: <HiOutlineShieldCheck size={24} className="text-purple-400" />,
    },
];

const Features = () => {
    return (
        <section id="features" className="section-padding bg-slate-950">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Powerful Features for Modern Teams
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        Everything you need to scale your operations with artificial intelligence, minus the complexity.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{
                                scale: 1.05,
                                borderColor: 'rgba(59, 130, 246, 0.5)',
                            }}
                            className="glass p-8 flex flex-col gap-4 border border-white/5 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-500/10 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mt-2">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
