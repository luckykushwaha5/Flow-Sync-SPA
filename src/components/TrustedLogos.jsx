import React from 'react';

const TrustedLogos = () => {
    const logos = ['QUANTUM', 'STELLAR', 'APOLLO', 'NEXUS', 'ORBIT'];

    return (
        <section className="py-12 border-y border-white/5 bg-slate-900/40">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16">
                <p className="text-center text-[10px] font-bold tracking-[0.2em] text-gray-500 mb-10 uppercase">
                    Trusted by Global Tech Leaders
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
                    {logos.map((logo) => (
                        <div
                            key={logo}
                            className="text-2xl font-black text-white/40 hover:text-white transition-all cursor-default select-none grayscale hover:grayscale-0 duration-500"
                        >
                            {logo}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustedLogos;
