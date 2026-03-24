import { motion } from "framer-motion";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/config";

interface HeroProps {
    dynamic_city?: string;
}

export function Hero({ dynamic_city }: HeroProps) {
    const { dynamicContent, branding } = config;
    const city = dynamic_city || dynamicContent.city;

    return (
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-white">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            {branding.slogan}
                        </div>

                        <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-6">
                            Tu sonrisa merece un cuidado <span className="text-primary">experto y humano</span> en {city}
                        </h1>

                        <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                            Bajo la dirección de la Dra. Amada. Odontología especializada y laboratorio dental propio para resultados precisos y rápidos.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <Button 
                                size="lg" 
                                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 shadow-xl shadow-primary/20 text-base"
                                onClick={() => window.location.href = '#contact'}
                            >
                                Agendar Consulta <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                            <Button 
                                variant="outline" 
                                size="lg" 
                                className="border-2 border-slate-200 text-slate-600 hover:border-primary hover:text-primary rounded-full px-8 h-14 bg-transparent"
                                onClick={() => window.location.href = `https://wa.me/${config.demoUser.whatsapp}`}
                            >
                                WhatsApp Directo
                            </Button>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-slate-500 font-medium">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-secondary w-5 h-5" />
                                <span>Sin dolor</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-secondary w-5 h-5" />
                                <span>Tecnología 3D</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-secondary w-5 h-5" />
                                <span>Garantía</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-900/10">
                            <img 
                                src="https://images.unsplash.com/photo-1538108149393-cebb47cdf504?q=80&w=2000&auto=format&fit=crop" 
                                alt="Consultorio Dental" 
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                        
                        {/* Floating Card */}
                        <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block animate-bounce-slow">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-400 uppercase font-bold">Ubicación</p>
                                    <p className="text-slate-800 font-bold leading-tight">{config.dynamicContent.localAnchor}</p>
                                </div>
                            </div>
                            <p className="text-xs text-slate-500">{city}, B.C.S.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}