import { motion } from 'framer-motion';
import { config } from '@/config';

export function Stats() {
    const { stats } = config.dynamicContent;

    const data = [
        { label: "Pacientes Atendidos", value: `${stats.projectsDone}`, suffix: "+" },
        { label: "Años de Experiencia", value: `${stats.experienceYears}`, suffix: "" },
        { label: "Sonrisas Nuevas", value: `${stats.happyClients}`, suffix: "+" },
        { label: "Satisfacción", value: "100", suffix: "%" },
    ];

    return (
        <section className="py-20 bg-primary text-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                    {data.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="flex items-center justify-center gap-1 mb-2">
                                <span className="text-5xl md:text-6xl font-display font-bold">
                                    {item.value}
                                </span>
                                <span className="text-3xl font-bold text-blue-200">
                                    {item.suffix}
                                </span>
                            </div>
                            <p className="text-blue-100 text-sm font-bold uppercase tracking-widest">
                                {item.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}