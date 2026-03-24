import { MapPin, Phone, Clock, ShieldCheck, Microscope, Smile, Activity } from 'lucide-react';

export interface ServiceItem {
    id: string;
    icon: any;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
            m2Built?: string;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
        address: string;
        mapLink: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: any[];
    testimonials: any[];
    products: any[];
}

export const config: Config = {
    branding: {
        name: "Dental OLA",
        slogan: "Odontologic Latino América",
        logo: "DENTAL OLA",
        trade: "Clínica Dental & Laboratorio",
    },
    dynamicContent: {
        city: "Cabo San Lucas",
        localAnchor: "Plaza San Basilio",
        stats: {
            projectsDone: 3500,
            experienceYears: 15,
            happyClients: 3200,
            m2Built: "100%"
        },
        specialization: {
            title: "Salud Integral",
            pain: "Dolor dental y estética comprometida",
            ego: "Tu Sonrisa Perfecta",
            hook: "Odontología Experta y Humana"
        },
        pricing: {
            basic: "Consulta General",
            comprehensive: "Tratamientos Especializados",
            retainer: "Planes Familiares"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico Digital",
                desc: "Escaneo 3D y radiografía digital para una evaluación precisa sin molestias."
            },
            {
                step: "02",
                title: "Plan Personalizado",
                desc: "Diseñamos tu nueva sonrisa digitalmente antes de tocar un solo diente."
            },
            {
                step: "03",
                title: "Resolución Clínica",
                desc: "Tratamientos indoloros con tecnología láser y materiales de alta gama."
            }
        ]
    },
    services: [
        {
            id: "01",
            icon: "🦷",
            title: "Odontología General",
            problem: "¿Dolor o incomodidad al comer?",
            agitation: "Ignorar molestias menores puede llevar a tratamientos costosos y dolorosos en el futuro.",
            solve: "Diagnóstico preciso y tratamientos preventivos para toda la familia.",
            price: "pricing.basic"
        },
        {
            id: "02",
            icon: "🔬",
            title: "Laboratorio Dental",
            problem: "¿Tiempos de espera largos para prótesis?",
            agitation: "Depender de laboratorios externos retrasa tu tratamiento y aumenta costos.",
            solve: "Contamos con laboratorio propio para entregas rápidas y ajustes precisos al momento.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "✨",
            title: "Estética Dental",
            problem: "¿Inseguridad al sonreír?",
            agitation: "Tu sonrisa es tu carta de presentación. Dientes manchados o desalineados afectan tu confianza.",
            solve: "Diseño de sonrisa, blanqueamiento y carillas con acabado natural.",
            price: "pricing.comprehensive"
        },
        {
            id: "04",
            icon: "🔧",
            title: "Prótesis e Implantes",
            problem: "¿Falta de piezas dentales?",
            agitation: "La pérdida dental afecta la masticación, la dicción y la estructura ósea de tu rostro.",
            solve: "Rehabilitación completa con materiales de alta durabilidad y estética superior.",
            price: "pricing.retainer"
        }
    ],
    demoUser: {
        name: "Dra. Amada",
        email: "contacto@dentalola.com",
        whatsapp: "526241293123",
        address: "Francisco de Santiago, Ampliación Juárez, 23469 Cabo San Lucas, B.C.S.",
        mapLink: "https://www.google.com/maps/place/Dental+OLA+Odontologic+Latino+Am%C3%A9rica-Los+Cabos/@22.8938545,-109.9123689,17z"
    },
    features: {
        showGallery: true,
        showProducts: false,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },
    gallery: [
        {
            title: "Diseño de Sonrisa",
            category: "Estética",
            image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Implante Unitario",
            category: "Cirugía",
            image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Ortodoncia Invisible",
            category: "Ortodoncia",
            image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop"
        },
        {
            title: "Blanqueamiento",
            category: "Estética",
            image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
        }
    ],
    testimonials: [
        {
            name: "María González",
            role: "Paciente de Ortodoncia",
            text: "La atención de la Dra. Amada es excelente. Me explicaron todo el proceso y los resultados fueron mejores de lo que esperaba.",
            tags: ["Amabilidad", "Resultados"]
        },
        {
            name: "Roberto Díaz",
            role: "Rehabilitación Oral",
            text: "Tener el laboratorio ahí mismo hizo que mis prótesis estuvieran listas rapidísimo. Muy recomendado.",
            tags: ["Rapidez", "Calidad"]
        },
        {
            name: "Sofía Castro",
            role: "Estética Dental",
            text: "Me devolvieron la confianza para sonreír. El trato es muy humano y profesional.",
            tags: ["Confianza", "Profesionalismo"]
        }
    ],
    products: []
};