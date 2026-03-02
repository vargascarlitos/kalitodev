import { ArrowRight, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import DeviceMockup from "@/components/ui/DeviceMockup";
import { SECTION_IDS, PERSONAL, SOCIAL_LINKS } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Background glow */}
      <div className="absolute right-0 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-primary/8 blur-[120px]" />
      <div className="absolute -left-20 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8">
        {/* Text content */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            {PERSONAL.alias}
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight text-text-primary sm:text-5xl lg:text-6xl">
            {PERSONAL.name.split(" ").slice(0, 2).join(" ")}
            <br />
            <span className="text-glow gradient-text">
              {PERSONAL.name.split(" ").slice(2).join(" ")}
            </span>
          </h1>

          <p className="mt-2 font-heading text-lg font-medium text-primary sm:text-xl">
            {PERSONAL.title}
          </p>

          <p className="mt-6 max-w-lg text-text-secondary md:text-lg">
            Especializado en desarrollo Flutter y liderazgo tecnico mobile con{" "}
            {PERSONAL.yearsExperience} anos de experiencia en fintech y banca digital
            en Paraguay. Apasionado por crear experiencias moviles seguras y escalables.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Button href={`#${SECTION_IDS.projects}`}>
              Ver Proyectos
              <ArrowRight size={16} />
            </Button>
            <Button variant="outline" href={`#${SECTION_IDS.contact}`}>
              <Mail size={16} />
              Contactar
            </Button>
          </div>

          {/* Quick stats */}
          <div className="mt-10 flex items-center justify-center gap-8 md:justify-start">
            <div>
              <div className="font-heading text-2xl font-bold text-text-primary">
                {PERSONAL.yearsExperience}
              </div>
              <div className="text-sm text-text-muted">Anos exp.</div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <div className="font-heading text-2xl font-bold text-text-primary">
                5+
              </div>
              <div className="text-sm text-text-muted">Empresas</div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <div className="font-heading text-2xl font-bold text-text-primary">
                15+
              </div>
              <div className="text-sm text-text-muted">Proyectos</div>
            </div>
          </div>
        </div>

        {/* Device mockup */}
        <div className="order-1 flex items-center justify-center md:order-2">
          <DeviceMockup />
        </div>
      </div>
    </section>
  );
}
