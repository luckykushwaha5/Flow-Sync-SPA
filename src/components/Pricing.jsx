import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiCheck, HiOutlineSupport } from 'react-icons/hi';
import { useModal } from '../context/ModalContext';

const Pricing = () => {
    const { openSignup, openPayment } = useModal();
    const [isYearly, setIsYearly] = useState(false);

    const plans = [
        {
            name: 'Starter',
            price: isYearly ? '24' : '29',
            features: ['5 Active Workflows', '10,000 AI Credits', 'Basic Analytics', 'Standard Integrations'],
            cta: 'Get Started',
            popular: false,
        },
        {
            name: 'Professional',
            price: isYearly ? '79' : '99',
            features: ['Unlimited Workflows', '100,000 AI Credits', 'Advanced Analytics', 'All Pro Integrations', 'Priority Support'],
            cta: 'Get Started',
            popular: true,
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            features: ['Unlimited Everything', 'Custom AI Training', 'Dedicated Manager', 'SLA Guarantee'],
            cta: 'Contact Sales',
            popular: false,
        },
    ];

    return (
        <section id="pricing" className="section-padding bg-slate-950">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">Scale your automation as you grow. No hidden fees.</p>

                    {/* Toggle */}
                    <div className="flex items-center justify-center gap-4 mb-12">
                        <span className={`text-sm ${!isYearly ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="w-12 h-6 rounded-full bg-slate-800 p-1 relative transition-colors duration-300"
                        >
                            <motion.div
                                animate={{ x: isYearly ? 24 : 0 }}
                                className="w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"
                            />
                        </button>
                        <span className={`text-sm ${isYearly ? 'text-white' : 'text-gray-500'}`}>
                            Yearly <span className="text-blue-400 font-bold ml-1">30% OFF</span>
                        </span>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-stretch">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`glass flex flex-col p-8 border ${plan.popular ? 'border-blue-500 scale-105 shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'border-white/5'
                                } relative overflow-hidden`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 py-1.5 px-6 bg-blue-500 text-white font-bold text-[10px] tracking-wider rounded-bl-xl uppercase">
                                    MOST POPULAR
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-bold text-white">
                                    {plan.price !== 'Custom' && '$'}{plan.price}
                                </span>
                                {plan.price !== 'Custom' && <span className="text-gray-500 font-medium">/mo</span>}
                            </div>

                            <div className="space-y-4 mb-10 flex-grow">
                                {plan.features.map((feature) => (
                                    <div key={feature} className="flex items-center gap-3">
                                        <HiCheck className="text-blue-400 flex-shrink-0" />
                                        <span className="text-sm text-gray-400">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => plan.cta === 'Get Started' ? openPayment(plan) : openSignup()}
                                className={`w-full py-4 rounded-full font-bold transition-all shadow-lg active:scale-95 cursor-pointer ${plan.popular
                                    ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-blue-500/20'
                                    : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                                    }`}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
