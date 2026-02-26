"use client";

import { motion } from "framer-motion";
import { GlassShard, type ShardShape } from "./glass-shard";

const steps: {
  label: string; title: string; text: string;
  shape: ShardShape; rot: number; active: boolean;
}[] = [
  {
    label: "Atual",
    title: "Beta Publica",
    text: "Uma versao preliminar esta disponivel para download. Ela representa um estagio inicial do desenvolvimento e serve como uma amostra da proposta do projeto.",
    shape: "shard1", rot: -1.5, active: true,
  },
  {
    label: "Proximo",
    title: "Capitulo 1",
    text: "O primeiro capitulo completo trara a experiencia integral de Glass Sentence, com narrativa, sistemas e qualidade visual finalizados.",
    shape: "shard4", rot: 2, active: false,
  },
  {
    label: "Em seguida",
    title: "Preview do Capitulo Seguinte",
    text: "Apos cada lancamento oficial, uma preview antecipada do proximo capitulo sera disponibilizada. Esse ciclo se repetira ao longo de todo o desenvolvimento.",
    shape: "shard6", rot: -2.5, active: false,
  },
];

function Dot({ active }: { active: boolean }) {
  if (active) {
    return (
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-text-secondary opacity-40" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-text-primary" />
      </span>
    );
  }
  return <span className="h-3 w-3 rounded-full border border-border-glass bg-bg-glass" />;
}

export function Roadmap() {
  return (
    <section className="relative px-6 py-32 sm:py-40">
      <div className="mx-auto max-w-4xl">

        {/* Section header */}
        <motion.div
          className="mb-20 flex items-center gap-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-display text-[0.65rem] tracking-[0.42em] uppercase text-text-muted">02</span>
          <h2 className="font-display italic text-3xl tracking-tight text-text-primary sm:text-4xl">
            Lançamentos
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-border-glass-hover to-transparent" />
        </motion.div>

        <div className="flex flex-col gap-12">
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex items-start gap-6">
              <div className="relative z-10 mt-12 flex shrink-0 items-start sm:mt-14">
                <Dot active={step.active} />
              </div>
              {i < steps.length - 1 && (
                <div className="absolute left-[5px] top-14 h-full w-px bg-gradient-to-b from-border-glass-hover via-border-glass to-transparent sm:top-16" />
              )}
              <div className="flex-1">
                <GlassShard shape={step.shape} delay={i * 0.12} rotate={step.rot}>
                  <div className="flex flex-col gap-3 px-10 py-11 sm:px-14 sm:py-13">
                    <span className={`text-[11px] font-medium tracking-[0.22em] uppercase ${
                      step.active ? "text-text-primary" : "text-text-muted"
                    }`}>
                      {step.label}
                    </span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                      {step.text}
                    </p>
                  </div>
                </GlassShard>
              </div>
            </div>
          ))}
        </div>

        <motion.p
          className="mt-14 text-center text-sm leading-relaxed text-text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          O ciclo de lancamento segue esse modelo: versao oficial seguida de preview do proximo capitulo.
        </motion.p>
      </div>
    </section>
  );
}
