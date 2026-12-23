import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import swiftstayImg from "@/assets/swiftstay.png";
import foodbankImg from "@/assets/foodbank.png";
import atvImg from "@/assets/atv.png";
import portfolioImg from "@/assets/portfolio.png";
import luminaraImg from "@/assets/luminara.png";
import calculatorImg from "@/assets/calculator.png";

const projects = [
  {
    title: "SwiftStay",
    description:
      "A full-stack accommodation booking platform with user authentication, dynamic data retrieval through RESTful APIs, and Stripe payment integration for secure transactions.",
    image: swiftstayImg,
    tags: ["React", "Node.js", "MongoDB", "Stripe", "REST API"],
    liveUrl: "https://swiftstay-frontend.vercel.app/",
    githubUrl: "https://github.com/kalugithub1/SwiftStay-Hotel-booking-web-app",
    featured: true,
  },
  {
    title: "FoodBank",
    description:
      "A full-stack food delivery web application with user authentication, dynamic menu management, order tracking, and Stripe-powered payment processing.",
    image: foodbankImg,
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Express"],
    liveUrl: null,
    githubUrl: "https://github.com/kalugithub1/Food-Delivery-web-app/",
    featured: true,
  },
  {
    title: "African Transformative Voice CBO",
    description:
      "A responsive website for a refugee-led organization, showcasing their programs, vision, mission, and services with enhanced accessibility.",
    image: atvImg,
    tags: ["React", "Node.js", "JavaScript", "TypeScript"],
    liveUrl: "https://africantransformativevoice.netlify.app/",
    githubUrl: "https://github.com/kalugithub1/African-Transformative-Voice-",
    featured: true,
  },
  {
    title: "The Luminara Alliance CBO",
    description:
      "A responsive website for a refugee-led organization, showcasing their programs, vision, mission, and services with enhanced accessibility.",
    image: luminaraImg,
    tags: ["React", "Node.js", "JavaScript", "TypeScript"],
    liveUrl: "https://luminaraalliance.org/",
    githubUrl: "https://github.com/kalugithub1/luminara-alliance",
    featured: true,
  },
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio showcasing projects, skills, and experience. Built with a clean, responsive design for an engaging browsing experience.",
    image: portfolioImg,
    tags: ["React", "Node.js", "JavaScript", "TypeScript"],
    liveUrl: "https://omarabas.netlify.app/",
    githubUrl: "https://github.com/kalugithub1/Omar_Abas_Portfolio_Website",
    featured: true,
  },
];

const transition = { type: "spring", duration: 0.5, bounce: 0 };

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-muted/30">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-mono text-primary mb-2">Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Selected work
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl">
            A collection of projects that showcase my skills in full-stack
            development and problem solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group rounded-xl bg-muted p-[1px] overflow-hidden hover:shadow-[0_0_20px_hsl(var(--primary)/0.15)] transition-shadow duration-300 `}
            >
              <div className="bg-background rounded-[11px] overflow-hidden">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300" />

                  {(project.liveUrl || project.githubUrl) && (
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                      aria-label={`Open ${project.title} ${project.liveUrl ? "website" : "source code"}`}
                    />
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          aria-label={`View ${project.title} source code`}
                        >
                          <Github size={16} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          aria-label={`View ${project.title} live demo`}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="skill-badge text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
