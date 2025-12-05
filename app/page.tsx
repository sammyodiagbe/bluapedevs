"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  Zap,
  Wrench,
  ArrowRight,
  CheckCircle2,
  Star,
  Sparkles,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import { services } from "@/lib/data/services";
import { portfolioItems } from "@/lib/data/portfolio";
import { testimonials } from "@/lib/data/testimonials";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Brain,
  Zap,
  Wrench,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Section background="white" padding="lg" className="min-h-[90vh] flex items-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 animate-float" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-50 rounded-full blur-3xl opacity-40" style={{ animationDelay: "1s" }} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="mb-6 inline-flex items-center gap-2">
                <Sparkles className="h-3 w-3" />
                Web, Mobile & AI Development
              </Badge>
            </motion.div>

            <motion.h1
              className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Transform Your Business with{" "}
              <span className="gradient-text">Custom Digital Solutions</span>
            </motion.h1>

            <motion.p
              className="text-xl lg:text-2xl text-slate-600 mb-10 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Expert development services in web, mobile, AI integration, and
              automation. From concept to launch, we build solutions that drive
              real business growth.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Link href="/request-service">
                <Button size="lg" className="group">
                  Request a Service
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/book-consultation">
                <Button size="lg" variant="outline">
                  Book Free Consultation
                </Button>
              </Link>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-8 pt-8 border-t border-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1">50+</div>
                <div className="text-sm text-slate-600">Projects Delivered</div>
              </div>
              <div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1 flex items-center gap-2">
                  5.0
                  <Star className="h-6 w-6 fill-cyan-400 text-cyan-400" />
                </div>
                <div className="text-sm text-slate-600">Client Rating</div>
              </div>
              <div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-1">98%</div>
                <div className="text-sm text-slate-600">On-Time Delivery</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,211,238,0.2),transparent)]" />
                <div className="text-center z-10">
                  <motion.div
                    className="mb-6"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <img src="/logo.svg" alt="BluapeDev" className="h-32 w-32 mx-auto drop-shadow-2xl" />
                  </motion.div>
                  <p className="text-2xl font-semibold text-white px-8">
                    Building Digital Excellence
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Services Overview */}
      <Section background="gray" padding="lg" className="gradient-bg">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Services We Offer
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive development solutions tailored to your needs. Choose
            from individual services or combine them for maximum impact.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div key={service.id} variants={item}>
                <Card hover padding="lg" className="h-full bg-white/90 backdrop-blur-sm border-blue-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-200">
                  <div className="flex items-start gap-4 mb-6">
                    <motion.div
                      className="p-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/30"
                      whileHover={{ scale: 1.05, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="h-7 w-7" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                        {service.name}
                      </h3>
                      <p className="text-sm text-blue-600 font-medium">
                        {service.typicalTimeline}
                      </p>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-slate-600"
                      >
                        <CheckCircle2 className="h-5 w-5 text-cyan-500 mt-0.5 flex-shrink-0" />
                        <span className="text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services#${service.id}`}>
                    <Button variant="outline" size="sm" fullWidth className="group">
                      Learn More
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Link href="/services">
            <Button size="lg" className="group">
              Compare All Services
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </Section>

      {/* Portfolio Preview */}
      <Section background="white" padding="lg">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Recent Projects
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A showcase of successful projects delivered for clients across
            various industries.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {portfolioItems.slice(0, 3).map((project, index) => (
            <motion.div key={project.id} variants={item}>
              <Card hover padding="md" className="h-full group transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 border-blue-100">
                <div className="aspect-video bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-xl mb-5 flex items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300 shadow-lg shadow-blue-500/20">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,211,238,0.15),transparent)]" />
                  <motion.span
                    className="text-6xl z-10"
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    📱
                  </motion.span>
                  <div className="absolute top-3 right-3 z-20">
                    <Badge className="bg-white/90 backdrop-blur-sm">{project.year}</Badge>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <Badge key={idx}>{tech}</Badge>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/portfolio">
            <Button size="lg" variant="outline" className="group">
              View All Projects
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </Section>

      {/* Testimonials */}
      <Section background="gray" padding="lg" className="gradient-bg">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Client Success Stories
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Hear what clients have to say about working together.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {testimonials.slice(0, 3).map((testimonial) => (
            <motion.div key={testimonial.id} variants={item}>
              <Card padding="lg" className="h-full bg-white/90 backdrop-blur-sm border-blue-100 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-cyan-400 text-cyan-400"
                    />
                  ))}
                </div>
                <p className="text-slate-700 mb-8 italic text-lg leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-slate-900 text-lg">
                    {testimonial.clientName}
                  </div>
                  <div className="text-sm text-slate-600 mt-1">
                    {testimonial.company && `${testimonial.company} • `}
                    {testimonial.projectType}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* CTA Section */}
      <Section background="white" padding="lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card padding="lg" className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white border-0 shadow-2xl shadow-blue-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.2),transparent)]" />
            <div className="text-center max-w-3xl mx-auto relative z-10">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl lg:text-2xl text-blue-100 mb-10 leading-relaxed">
                Let&apos;s discuss how we can help bring your vision to life. Book
                a free consultation or submit a detailed service request.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/request-service">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-zinc-900 hover:bg-zinc-100 group"
                  >
                    Request Service
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/book-consultation">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-zinc-900"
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
