import { config } from "@/config";
import { Facebook, Instagram } from "lucide-react";

export function Footer() {
    const { branding, demoUser } = config;

    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-12 mb-16">
                    <div>
                        <h3 className="text-2xl font-display font-bold mb-6">{branding.name}</h3>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            {branding.slogan}. Comprometidos con tu salud bucal y la estética de tu sonrisa.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-bold mb-6">Contacto</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li>{demoUser.address}</li>
                            <li>{demoUser.whatsapp}</li>
                            <li>{demoUser.email}</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Horario</h4>
                        <ul className="space-y-2 text-slate-400">
                            <li className="flex justify-between"><span>Lunes - Viernes</span> <span>9:00 - 19:00</span></li>
                            <li className="flex justify-between"><span>Sábado</span> <span>9:00 - 14:00</span></li>
                            <li className="flex justify-between"><span>Domingo</span> <span>Cerrado</span></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} {branding.name}. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}