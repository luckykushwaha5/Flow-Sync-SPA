import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
    const [activeModal, setActiveModal] = useState(null); // 'login' | 'signup' | 'payment' | null
    const [activePlan, setActivePlan] = useState(null);

    const openLogin = () => setActiveModal('login');
    const openSignup = () => setActiveModal('signup');
    const openPayment = (plan) => {
        setActivePlan(plan);
        setActiveModal('payment');
    };
    const toggleAuth = () => setActiveModal(prev => prev === 'login' ? 'signup' : 'login');
    const closeAll = () => {
        setActiveModal(null);
        setActivePlan(null);
    };

    return (
        <ModalContext.Provider value={{ activeModal, activePlan, openLogin, openSignup, openPayment, toggleAuth, closeAll }}>
            {children}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};
