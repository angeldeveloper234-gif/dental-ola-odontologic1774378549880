import { motion } from "framer-motion";
import { config } from "@/config";
import { Stats, Testimonials, CTA } from "@/components/sections";
import { SEO } from "@/components/ui/SEO";
import { CheckCircle2 } from "lucide-react";

export function About() {
    const { branding } = config;

    return (
        <main className="pt-24 min-h-screen bg-white">
            <SEO title="Nosotros" description={`Conoce a la Dra. Amada y el equipo de ${branding.name}.`} />

            <section className="py-20 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="space-y-6"
                        >
                            <span className="text-primary font-bold tracking-widest uppercase text-sm">Sobre Nosotros</span>
                            <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900">
                                Pasión por la <span className="text-primary">Odontología</span> y el Servicio Humano
                            </h1>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                En {branding.name}, entendemos que visitar al dentista puede generar ansiedad. Por eso, hemos creado un ambiente relajado y seguro donde tu comodidad es nuestra prioridad.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Bajo la dirección de la Dra. Amada, combinamos experiencia clínica con tecnología de vanguardia y un laboratorio dental integrado para ofrecerte tratamientos integrales sin desplazamientos innecesarios.
                            </p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                {["Laboratorio Propio", "Tecnología Digital", "Atención Personalizada", "Ubicación Céntrica"].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="text-secondary w-5 h-5" />
                                        <span className="text-slate-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="relative"
                        >
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                                <img 
                                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop" 
                                    alt="Dra. Amada"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-2xl shadow-xl max-w-xs">
                                <p className="font-display font-bold text-xl text-primary">Dra. Amada</p>
                                <p className="text-slate-500 text-sm">Directora Clínica</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Stats />
            <Testimonials />
            <CTA />
        </main>
    );
}