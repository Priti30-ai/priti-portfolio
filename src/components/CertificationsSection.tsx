import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink, Clock } from "lucide-react";
import { CERTIFICATIONS } from "@/data/profile";

const CertificationsSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" className="section-padding border-t border-border/50" ref={ref}>
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="section-eyebrow">Certifications &amp; Courses</p>
          <h2 className="section-title mb-2">
            Completed <span className="gradient-text">Courses</span>
          </h2>
          <p className="section-lead">
            Course completions listed on my resume; certificate previews will appear here once PDF/image files are attached.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass rounded-xl p-6 hover:border-primary/45 hover:glow transition-all duration-300 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                    <Award size={19} />
                  </div>
                  <span className="text-xs font-mono text-accent">{cert.issuer}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-display text-foreground">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-1.5">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                  <Clock size={12} />
                  {cert.dateLabel}
                </span>

                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent transition-colors"
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
