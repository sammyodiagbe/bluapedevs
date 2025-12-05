"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import { portfolioItems } from "@/lib/data/portfolio";
import { services } from "@/lib/data/services";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function PortfolioPage() {
  return (
    <div>
      {/* Hero */}
      <Section background="white" padding="md">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Portfolio
          </motion.h1>
          <motion.p
            className="text-xl lg:text-2xl text-slate-600 mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            A showcase of projects delivered for clients across various
            industries. Each project represents a unique challenge solved with
            custom solutions.
          </motion.p>
        </motion.div>
      </Section>

      {/* Portfolio Grid */}
      <Section background="gray" padding="lg" className="gradient-bg">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {portfolioItems.map((project) => {
            const serviceNames = project.services
              .map((serviceId) => {
                const service = services.find((s) => s.id === serviceId);
                return service?.name;
              })
              .filter(Boolean);

            return (
              <motion.div key={project.id} variants={item}>
                <Card hover padding="md" className="h-full group bg-white/90 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10">
                  <div className="aspect-video bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-xl mb-5 flex items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300 shadow-lg shadow-blue-500/20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
                    <motion.span
                      className="text-6xl z-10"
                      animate={{ rotate: [0, 10, 0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      📱
                    </motion.span>
                    <div className="absolute top-3 right-3 z-20">
                      <Badge className="bg-white/90 backdrop-blur-sm">
                        {project.year}
                      </Badge>
                    </div>
                  </div>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {serviceNames.map((name, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Badge variant="info">{name}</Badge>
                      </motion.div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-semibold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 mb-5 leading-relaxed text-lg">
                    {project.description}
                  </p>

                  <div className="mb-5">
                    <div className="text-sm font-medium text-slate-700 mb-3">
                      Technologies:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Badge>{tech}</Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {project.url && (
                    <motion.a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-2 font-medium group/link"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      View Project
                      <ExternalLink className="h-4 w-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      {/* Stats */}
      <Section background="white" padding="md">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-3">50+</div>
            <div className="text-slate-600 text-lg">Projects Completed</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-3">30+</div>
            <div className="text-slate-600 text-lg">Happy Clients</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-3">5</div>
            <div className="text-slate-600 text-lg">Years Experience</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-3">98%</div>
            <div className="text-slate-600 text-lg">Client Satisfaction</div>
          </motion.div>
        </motion.div>
      </Section>

      {/* CTA */}
      <Section background="gray" padding="lg" className="gradient-bg">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card padding="lg" className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white border-0 shadow-2xl shadow-blue-500/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
            <div className="text-center max-w-3xl mx-auto relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl lg:text-2xl text-blue-100 mb-10 leading-relaxed">
                Let&apos;s create something amazing together. Get in touch to discuss
                your project requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/request-service">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-blue-700 hover:bg-blue-50 group shadow-lg"
                  >
                    Request Service
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/book-consultation">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-blue-700"
                  >
                    Book Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </motion.div>
      </Section>
    </div>
  );
}
