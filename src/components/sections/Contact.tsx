import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { config } from "@/config";

const schema = z.object({
    name: z.string().min(2, "Nombre requerido"),
    phone: z.string().min(10, "Teléfono inválido"),
    message: z.string().min(5, "Mensaje muy corto"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { demoUser } = config;
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data: FormData) => {
        const text = `Hola, soy ${data.name}. ${data.message}. Mi teléfono es ${data.phone}`;
        window.open(`https://wa.me/${demoUser.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
        reset();
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Info */}
                    <div className="space-y-10">
                        <div>
                            <h3 className="text-2xl font-display font-bold text-slate-900 mb-6">Información de Contacto</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Ubicación</p>
                                        <p className="text-slate-600">{demoUser.address}</p>
                                        <a href={demoUser.mapLink} target="_blank" className="text-primary text-sm font-bold hover:underline mt-1 block">Ver en Google Maps</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Teléfono / WhatsApp</p>
                                        <p className="text-slate-600">{demoUser.whatsapp}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-primary shrink-0">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">Horario</p>
                                        <p className="text-slate-600">Lunes a Sábado: 9:00 AM - 7:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-slate-50 p-8 md:p-10 rounded-3xl shadow-sm border border-slate-100">
                        <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">Envíanos un Mensaje</h3>
                        <p className="text-slate-500 mb-8">Te responderemos a la brevedad posible.</p>
                        
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div>
                                <input 
                                    {...register("name")}
                                    placeholder="Nombre Completo"
                                    className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                                {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
                            </div>
                            <div>
                                <input 
                                    {...register("phone")}
                                    placeholder="Teléfono"
                                    className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                                {errors.phone && <span className="text-red-500 text-xs mt-1 block">{errors.phone.message}</span>}
                            </div>
                            <div>
                                <textarea 
                                    {...register("message")}
                                    rows={4}
                                    placeholder="¿En qué podemos ayudarte?"
                                    className="w-full px-6 py-4 rounded-xl bg-white border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                />
                                {errors.message && <span className="text-red-500 text-xs mt-1 block">{errors.message.message}</span>}
                            </div>
                            <Button 
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-6 text-lg rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
                            >
                                {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}