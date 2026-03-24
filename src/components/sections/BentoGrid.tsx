import { motion } from "framer-motion";
import { ShieldCheck, Clock, Heart, Microscope } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
    {
        title: "Tecnología Sin Dolor",
        description: "Equipos de última generación para tratamientos mínimamente invasivos.",
        icon: <Microscope className="h-6 w-6 text-white" />,
        className: "md:col-span-2 bg-primary text-white",
        textColor: "text-blue-100"
    },
    {
        title: "Garantía",
        description: "Respaldo por escrito en prótesis e implantes.",
        icon: <ShieldCheck className="h-6 w-6 text-primary" />,
        className: "md:col-span-1 bg-white border border-slate-100",
        textColor: "text-slate-500"
    },
    {
        title: "Atención Rápida",
        description: "Citas puntuales y laboratorio propio.",
        icon: <Clock className="h-6 w-6 text-primary" />,
        className: "md:col-span-1 bg-white border border-slate-100",
        textColor: "text-slate-500"
    },
    {
        title: "Trato Humano",
        description: "Empatía y calidez en cada consulta para que te sientas en casa.",
        icon: <Heart className="h-6 w-6 text-green-600" />,
        className: "md:col-span-2 bg-green-50 border border-green-100",
        textColor: "text-green-700"
    },
];

export function BentoGrid() {
    return (
        <section className="py-24 bg-white">
            <div className="container px-6 mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
                        ¿Por qué elegir Dental OLA?
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={cn(
                                "rounded-3xl p-8 flex flex-col justify-between min-h-[200px] shadow-sm",
                                item.className
                            )}
                        >
                            <div className="mb-4 p-3 rounded-xl bg-white/10 w-fit">
                                {item.icon}
                            </div>
                            <div>
                                <h3 className={cn("text-xl font-bold mb-2", item.className.includes("text-white") ? "text-white" : "text-slate-900")}>
                                    {item.title}
                                </h3>
                                <p className={cn("text-sm", item.textColor)}>
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}