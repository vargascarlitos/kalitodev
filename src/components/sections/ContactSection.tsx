import { Mail, Linkedin, Github } from "lucide-react";
import Button from "@/components/ui/Button";
import { SECTION_IDS, PERSONAL, SOCIAL_LINKS } from "@/lib/constants";

export default function ContactSection() {
  return (
    <section
      id={SECTION_IDS.contact}
      className="relative py-20 lg:py-32"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold text-text-primary md:text-4xl lg:text-5xl">
          Interesado en{" "}
          <span className="gradient-text">colaborar</span>?
        </h2>
        <p className="mt-4 text-text-secondary md:text-lg">
          Siempre abierto a nuevos proyectos y oportunidades en desarrollo mobile
          y fintech. No dudes en contactarme.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href={SOCIAL_LINKS.email}>
            <Mail size={16} />
            {PERSONAL.email}
          </Button>
        </div>

        {/* Social links */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-text-secondary transition-all hover:border-primary hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-text-secondary transition-all hover:border-primary hover:text-primary"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
