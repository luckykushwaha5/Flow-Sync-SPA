import React from 'react';
import { FaTwitter, FaFacebookF, FaLinkedinIn, FaGithub } from 'react-icons/fa';

const Footer = () => {
    const footerLinks = [
        {
            title: 'Product',
            links: ['Features', 'Integrations', 'Pricing', 'Changelog'],
        },
        {
            title: 'Company',
            links: ['About', 'Careers', 'Privacy', 'Terms'],
        },
        {
            title: 'Resources',
            links: ['Documentation', 'Help Center', 'API Docs', 'Status'],
        },
    ];

    return (
        <footer className="pt-24 pb-12 border-t border-white/5 bg-slate-950 px-6 md:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                {/* Brand Column */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                            <div className="w-4 h-4 bg-white rounded-full"></div>
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight text-white">FlowSync</span>
                    </div>
                    <p className="text-gray-500 max-w-sm leading-relaxed text-sm">
                        Building the world's most intelligent workflow platform. Automate everything, sync everywhere.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"><FaTwitter size={16} /></a>
                        <a href="#" className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"><FaFacebookF size={16} /></a>
                        <a href="#" className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"><FaLinkedinIn size={16} /></a>
                        <a href="#" className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"><FaGithub size={16} /></a>
                    </div>
                </div>

                {/* Link Columns */}
                {footerLinks.map((column) => (
                    <div key={column.title} className="flex flex-col gap-6">
                        <h4 className="text-white font-bold text-sm tracking-wider uppercase">{column.title}</h4>
                        <ul className="flex flex-col gap-4">
                            {column.links.map((link) => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Bottom Bar */}
            <div className="max-w-[1400px] mx-auto px-6 md:px-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-medium">
                <p>© 2024 FlowSync Inc. All rights reserved.</p>
                <div className="flex items-center gap-8 uppercase tracking-widest">
                    <a href="#" className="hover:text-white transition-colors">Security</a>
                    <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
