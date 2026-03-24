import { motion } from "framer-motion";
import { config } from "@/config";
import { Features, FAQ, CTA } from "@/components/sections";
import { SEO } from "@/components/ui/SEO";

export function Services() {
    const { services } = config;

    return (
        <main className="pt-24 min-h-screen bg-slate-50">
            <SEO title="Tratamientos" description="Servicios dentales especializados en Cabo San Lucas." />

            <section className="py-20 px-6">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6">
                        Soluciones Integrales para tu <span className="text-primary">Salud Bucal</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Desde limpiezas preventivas hasta rehabilitaciones complejas, todo en un mismo lugar.
                    </p>
                </div>
            </section>

            <section className="py-12 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                            >
                                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-display font-bold text-slate-900 mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-slate-500 text-sm mb-4 italic border-l-2 border-secondary pl-4">
                                    {service.problem}
                                </p>
                                <p className="text-slate-600 leading-relaxed">
                                    {service.solve}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <FAQ />
            <CTA />
        </main>
    );
}