import { motion } from "framer-motion";
import { config } from "@/config";

export function Features() {
    const { services } = config;

    return (
        <section id="services" className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm">Nuestros Tratamientos</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-2">
                        Excelencia en <span className="text-primary">Odontología</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                        >
                            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-display font-bold text-slate-900 mb-3">
                                {service.title}
                            </h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-4">
                                {service.agitation}
                            </p>
                            <div className="w-full h-1 bg-blue-50 group-hover:bg-primary transition-colors rounded-full" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}