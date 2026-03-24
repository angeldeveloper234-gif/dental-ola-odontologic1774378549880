import { Hero, Gallery, Stats, Features, Testimonials, CTA, Contact, FAQ, BentoGrid } from "@/components/sections";
import { CustomCursor } from "@/components/features/CustomCursor";
import { SEO } from "@/components/ui/SEO";
import { config } from "@/config";

export function Home() {
    const { branding, features } = config;

    return (
        <main className="relative bg-white selection:bg-primary/20 selection:text-primary">
            <SEO 
                description={`Clínica ${branding.name}. Odontología especializada en ${config.dynamicContent.city}. ${branding.slogan}.`}
                keywords={`${branding.name}, dentista, odontólogo, implantes, ortodoncia, cabo san lucas`}
            />
            <Hero />
            {features.showStats && <Stats />}
            <BentoGrid />
            <Features />
            {features.showGallery && <Gallery />}
            {features.showTestimonials && <Testimonials />}
            <CTA />
            <Contact />
            {features.showFAQ && <FAQ />}
            <CustomCursor />
        </main>
    );
}