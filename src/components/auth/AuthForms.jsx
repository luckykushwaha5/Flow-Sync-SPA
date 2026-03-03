import React from 'react';
import { HiX } from 'react-icons/hi';
import { useModal } from '../../context/ModalContext';

export const LoginForm = () => {
    const { activeModal, toggleAuth, closeAll } = useModal();
    const isVisible = activeModal === 'login';

    return (
        <div
            className="glass p-8 md:p-10 border-white/10 relative min-h-[580px] flex flex-col transition-opacity duration-300"
            style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'translateZ(1px)',
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? 'auto' : 'none'
            }}
        >
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h2>
                <button
                    onClick={closeAll}
                    className="p-2 rounded-full hover:bg-white/5 text-gray-500 hover:text-white transition-all cursor-pointer"
                >
                    <HiX size={24} />
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-sm font-medium text-gray-400">Password</label>
                            <a href="#" className="text-xs text-blue-400 hover:underline cursor-pointer">Forgot password?</a>
                        </div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full py-4 text-base cursor-pointer">
                        Sign In
                    </button>
                    <p className="text-center text-sm text-gray-500 pt-4">
                        Don't have an account? <button onClick={toggleAuth} className="text-blue-400 hover:underline cursor-pointer">Create an Account</button>
                    </p>
                </form>
            </div>
        </div>
    );
};

export const SignupForm = () => {
    const { activeModal, toggleAuth, closeAll } = useModal();
    const isVisible = activeModal === 'signup';

    return (
        <div
            className="glass p-8 md:p-10 border-white/10 absolute inset-0 min-h-[580px] flex flex-col transition-opacity duration-300"
            style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg) translateZ(1px)',
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? 'auto' : 'none'
            }}
        >
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white tracking-tight">Start Free Trial</h2>
                <button
                    onClick={closeAll}
                    className="p-2 rounded-full hover:bg-white/5 text-gray-500 hover:text-white transition-all cursor-pointer"
                >
                    <HiX size={24} />
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-center">
                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                            <input
                                type="text"
                                placeholder="John"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                            <input
                                type="text"
                                placeholder="Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Work Email</label>
                        <input
                            type="email"
                            placeholder="john@company.com"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Workspace Name</label>
                        <input
                            type="text"
                            placeholder="my-team"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full py-4 text-base cursor-pointer">
                        Start 14-Day Free Trial
                    </button>
                    <p className="text-center text-sm text-gray-500 pt-4">
                        Already have an account? <button onClick={toggleAuth} className="text-blue-400 hover:underline cursor-pointer">Sign In</button>
                    </p>
                </form>
            </div>
        </div>
    );
};
