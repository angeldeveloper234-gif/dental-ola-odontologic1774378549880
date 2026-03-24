import { motion } from "framer-motion";
import { config } from "@/config";
import { Contact as ContactSection, FAQ } from "@/components/sections";
import { SEO } from "@/components/ui/SEO";

export function Contact() {
    return (
        <main className="pt-24 min-h-screen bg-white">
            <SEO title="Contacto y Citas" description="Agenda tu cita en Dental OLA." />
            
            <section className="py-12 px-6 bg-blue-50/50">
                <div className="container mx-auto text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-4"
                    >
                        Agenda tu <span className="text-primary">Visita</span>
                    </motion.h1>
                    <p className="text-slate-600 text-lg">Estamos listos para atenderte en Cabo San Lucas</p>
                </div>
            </section>

            <ContactSection />
            <FAQ />
        </main>
    );
}