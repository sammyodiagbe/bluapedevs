"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  Zap,
  Wrench,
  CheckCircle2,
  Clock,
  Code2,
  ArrowRight,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import Badge from "@/components/ui/Badge";
import { services } from "@/lib/data/services";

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

export default function ServicesPage() {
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
            Development Services
          </motion.h1>
          <motion.p
            className="text-xl lg:text-2xl text-slate-600 mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Choose from a range of specialized services designed to help your
            business grow. Each service can be customized to your specific
            needs and budget.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link href="/request-service">
              <Button size="lg" className="group">
                Request a Service
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/book-consultation">
              <Button size="lg" variant="outline">
                Book Consultation
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </Section>

      {/* Service Details */}
      <Section background="gray" padding="lg" className="gradient-bg">
        <div className="space-y-20">
          {services.map((service, serviceIndex) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: serviceIndex * 0.1 }}
              >
                <Card padding="lg" className="bg-white/90 backdrop-blur-sm border-blue-100 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-5 mb-8">
                        <motion.div
                          className="p-5 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl shadow-lg shadow-blue-500/30"
                          whileHover={{ scale: 1.05, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Icon className="h-10 w-10" />
                        </motion.div>
                        <div>
                          <h2 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
                            {service.name}
                          </h2>
                          <div className="flex items-center gap-2 text-slate-600">
                            <Clock className="h-5 w-5 text-blue-600" />
                            <span className="text-lg font-medium">{service.typicalTimeline}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="mb-8">
                        <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                          What&apos;s Included
                        </h3>
                        <motion.ul
                          className="grid grid-cols-1 md:grid-cols-2 gap-4"
                          variants={container}
                          initial="hidden"
                          whileInView="show"
                          viewport={{ once: true }}
                        >
                          {service.features.map((feature, index) => (
                            <motion.li
                              key={index}
                              variants={item}
                              className="flex items-start gap-3 text-slate-700 text-lg"
                            >
                              <CheckCircle2 className="h-6 w-6 text-cyan-500 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </motion.li>
                          ))}
                        </motion.ul>
                      </div>

                      <div>
                        <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                          Technologies Used
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech, index) => (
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
                    </div>

                    <div className="lg:col-span-1">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 sticky top-24 border border-blue-200/50">
                        <h3 className="text-2xl font-semibold text-slate-900 mb-6">
                          Perfect For
                        </h3>
                        <ul className="space-y-4 mb-8">
                          {service.useCases.map((useCase, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start gap-3 text-slate-700 text-lg"
                            >
                              <Code2 className="h-6 w-6 text-blue-600 mt-0.5 flex-shrink-0" />
                              <span>{useCase}</span>
                            </motion.li>
                          ))}
                        </ul>
                        <Link href="/request-service">
                          <Button fullWidth className="group">
                            Get Started
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* Comparison Table */}
      <Section background="white" padding="lg">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-6 tracking-tight">
            Service Comparison
          </h2>
          <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Compare all services at a glance to find the perfect fit for your
            project needs.
          </p>
        </motion.div>

        <motion.div
          className="overflow-x-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-blue-600">
                <th className="text-left py-5 px-6 font-semibold text-slate-900 text-lg">
                  Service
                </th>
                <th className="text-left py-5 px-6 font-semibold text-slate-900 text-lg">
                  Timeline
                </th>
                <th className="text-left py-5 px-6 font-semibold text-slate-900 text-lg">
                  Best For
                </th>
                <th className="text-left py-5 px-6 font-semibold text-slate-900 text-lg">
                  Key Technologies
                </th>
              </tr>
            </thead>
            <tbody>
              {services.map((service, index) => {
                const Icon = iconMap[service.icon];
                return (
                  <motion.tr
                    key={service.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`border-b border-blue-100 hover:bg-blue-50/30 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-blue-50/20"
                    }`}
                  >
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-4">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <span className="font-semibold text-slate-900 text-lg">
                          {service.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-slate-700 text-lg">
                      {service.typicalTimeline}
                    </td>
                    <td className="py-5 px-6 text-slate-700 text-base">
                      {service.useCases.slice(0, 2).join(", ")}
                    </td>
                    <td className="py-5 px-6">
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.slice(0, 3).map((tech, i) => (
                          <Badge key={i}>{tech}</Badge>
                        ))}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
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
                Not Sure Which Service You Need?
              </h2>
              <p className="text-xl lg:text-2xl text-blue-100 mb-10 leading-relaxed">
                Book a free consultation and we&apos;ll help you determine the best
                approach for your project.
              </p>
              <Link href="/book-consultation">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-blue-700 hover:bg-blue-50 group shadow-lg"
                >
                  Schedule Free Consultation
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </Section>
    </div>
  );
}
