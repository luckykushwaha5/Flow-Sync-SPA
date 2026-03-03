import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';

const Modal = ({ isOpen, onClose, children, activeView }) => {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEsc);
        }
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 perspective-1000">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                    />

                    {/* Modal Container with 3D Rotation */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.9,
                            rotateY: activeView === 'login' ? 0 : 180
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotateY: activeView === 'login' ? 0 : 180
                        }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{
                            duration: 0.6,
                            type: "spring",
                            stiffness: 260,
                            damping: 20
                        }}
                        style={{ transformStyle: "preserve-3d" }}
                        className="relative w-full max-w-lg shadow-2xl"
                    >
                        {/* Internal Glow (Fixed position relative to container) */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-blue-500/10 blur-[80px] rounded-full -z-10" />

                        {children}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
