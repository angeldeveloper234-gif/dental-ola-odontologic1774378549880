import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { config } from '@/config';

export const MobileConversionBar: React.FC = () => {
    const { whatsapp } = config.demoUser;
    
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-0 left-0 right-0 z-[60] sm:hidden grid grid-cols-2 h-20 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-slate-100"
        >
            <a
                href={`tel:${whatsapp}`}
                className="flex flex-col items-center justify-center gap-1 text-slate-600 active:bg-slate-50 transition-colors border-r border-slate-100"
            >
                <Phone size={24} className="text-primary" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Llamar</span>
            </a>
            <a
                href={`https://wa.me/${whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1 text-slate-600 active:bg-slate-50 transition-colors"
            >
                <MessageCircle size={24} className="text-green-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest">WhatsApp</span>
            </a>
        </motion.div>
    );
};