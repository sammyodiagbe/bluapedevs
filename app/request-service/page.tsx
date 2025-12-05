"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { services } from "@/lib/data/services";
import { ServiceRequest } from "@/lib/types";

const STEPS = [
  { id: 1, name: "Service Selection", description: "Choose your services" },
  { id: 2, name: "Project Details", description: "Tell us about your project" },
  { id: 3, name: "Timeline & Budget", description: "Set expectations" },
  { id: 4, name: "Contact Info", description: "How to reach you" },
  { id: 5, name: "Review & Submit", description: "Confirm details" },
];

export default function RequestServicePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<ServiceRequest>>({
    serviceTypes: [],
    projectDetails: "",
    existingWebsite: "",
    timeline: "",
    budgetRange: "",
    additionalNotes: "",
    contactInfo: {
      name: "",
      email: "",
      company: "",
      phone: "",
    },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateFormData = (updates: Partial<ServiceRequest>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const updateContactInfo = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo!,
        [field]: value,
      },
    }));
  };

  const toggleService = (serviceId: string) => {
    const currentServices = formData.serviceTypes || [];
    if (currentServices.includes(serviceId)) {
      updateFormData({
        serviceTypes: currentServices.filter((id) => id !== serviceId),
      });
    } else {
      updateFormData({ serviceTypes: [...currentServices, serviceId] });
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return (formData.serviceTypes?.length || 0) > 0;
      case 2:
        return (formData.projectDetails?.length || 0) > 10;
      case 3:
        return formData.timeline && formData.timeline.length > 0;
      case 4:
        return (
          formData.contactInfo?.name &&
          formData.contactInfo?.email &&
          formData.contactInfo.email.includes("@")
        );
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/submit-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit request");
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error("Error submitting request:", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Section background="white" padding="lg">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-10 w-10 text-cyan-500" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-4">
              Request Received!
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Thank you for your service request. We&apos;ll review your details and
              get back to you within 24 hours with a custom quote and next
              steps.
            </p>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 mb-8 border border-blue-200/50">
              <h3 className="font-semibold text-slate-900 mb-2">
                What Happens Next?
              </h3>
              <ol className="text-left text-slate-600 space-y-2">
                <li>1. We&apos;ll review your project requirements</li>
                <li>2. You&apos;ll receive a detailed proposal via email</li>
                <li>3. We&apos;ll schedule a call to discuss any questions</li>
                <li>4. Once approved, we&apos;ll begin the project</li>
              </ol>
            </div>
            <Button onClick={() => (window.location.href = "/")} size="lg">
              Return to Home
            </Button>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <div>
      {/* Hero */}
      <Section background="white" padding="md">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-6">
            Request a Service
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Fill out this detailed form to help us understand your project
            needs. This ensures we can provide an accurate quote and timeline.
          </p>
        </div>
      </Section>

      {/* Progress Steps */}
      <Section background="gray" padding="sm">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-2 ${
                      currentStep > step.id
                        ? "bg-cyan-500 text-white"
                        : currentStep === step.id
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white"
                        : "bg-blue-100 text-blue-400"
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  <div className="text-center hidden md:block">
                    <div className="text-sm font-medium text-slate-900">
                      {step.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {step.description}
                    </div>
                  </div>
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      currentStep > step.id ? "bg-cyan-500" : "bg-blue-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Form Content */}
      <Section background="white" padding="lg">
        <div className="max-w-3xl mx-auto">
          <Card padding="lg">
            {/* Step 1: Service Selection */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Select Service(s)
                </h2>
                <p className="text-slate-600 mb-6">
                  Choose one or more services that match your needs. You can
                  select multiple services if needed.
                </p>
                <div className="space-y-3">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        formData.serviceTypes?.includes(service.id)
                          ? "border-blue-600 bg-blue-50 shadow-sm shadow-blue-500/10"
                          : "border-blue-100 hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold text-slate-900 mb-1">
                            {service.name}
                          </div>
                          <div className="text-sm text-slate-600">
                            {service.shortDescription}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            Typical timeline: {service.typicalTimeline}
                          </div>
                        </div>
                        {formData.serviceTypes?.includes(service.id) && (
                          <Check className="h-6 w-6 text-blue-600 flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Project Details */}
            {currentStep === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Project Details
                </h2>
                <p className="text-slate-600 mb-6">
                  Tell us about your project. The more details you provide, the
                  better we can understand your needs.
                </p>
                <div className="space-y-4">
                  <Textarea
                    label="Describe Your Project"
                    placeholder="What are you trying to build? What problems are you solving? What are your goals?"
                    rows={6}
                    required
                    value={formData.projectDetails}
                    onChange={(e) =>
                      updateFormData({ projectDetails: e.target.value })
                    }
                    helperText="Minimum 10 characters"
                  />
                  <Input
                    label="Existing Website (if any)"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.existingWebsite}
                    onChange={(e) =>
                      updateFormData({ existingWebsite: e.target.value })
                    }
                    helperText="Optional: Link to your current website or relevant materials"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Timeline & Budget */}
            {currentStep === 3 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Timeline & Budget
                </h2>
                <p className="text-slate-600 mb-6">
                  Help us understand your timeline and budget expectations.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      When do you need this completed? *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "ASAP (1-2 weeks)",
                        "1-2 months",
                        "2-3 months",
                        "3+ months",
                        "Flexible",
                      ].map((option) => (
                        <button
                          key={option}
                          onClick={() => updateFormData({ timeline: option })}
                          className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                            formData.timeline === option
                              ? "border-blue-600 bg-blue-50 shadow-sm shadow-blue-500/10"
                              : "border-blue-100 hover:border-blue-300"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Budget Range (Optional)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "Under $5k",
                        "$5k - $10k",
                        "$10k - $25k",
                        "$25k - $50k",
                        "$50k+",
                        "Not sure yet",
                      ].map((option) => (
                        <button
                          key={option}
                          onClick={() =>
                            updateFormData({ budgetRange: option })
                          }
                          className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                            formData.budgetRange === option
                              ? "border-blue-600 bg-blue-50 shadow-sm shadow-blue-500/10"
                              : "border-blue-100 hover:border-blue-300"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Contact Info */}
            {currentStep === 4 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Contact Information
                </h2>
                <p className="text-slate-600 mb-6">
                  How can we reach you to discuss your project?
                </p>
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.contactInfo?.name}
                    onChange={(e) => updateContactInfo("name", e.target.value)}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                    required
                    value={formData.contactInfo?.email}
                    onChange={(e) =>
                      updateContactInfo("email", e.target.value)
                    }
                  />
                  <Input
                    label="Company (Optional)"
                    type="text"
                    placeholder="Acme Inc."
                    value={formData.contactInfo?.company}
                    onChange={(e) =>
                      updateContactInfo("company", e.target.value)
                    }
                  />
                  <Input
                    label="Phone Number (Optional)"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.contactInfo?.phone}
                    onChange={(e) =>
                      updateContactInfo("phone", e.target.value)
                    }
                  />
                  <Textarea
                    label="Additional Notes (Optional)"
                    placeholder="Any other details you'd like to share?"
                    rows={4}
                    value={formData.additionalNotes}
                    onChange={(e) =>
                      updateFormData({ additionalNotes: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            {/* Step 5: Review */}
            {currentStep === 5 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">
                  Review Your Request
                </h2>
                <p className="text-slate-600 mb-6">
                  Please review your information before submitting.
                </p>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Selected Services
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {formData.serviceTypes?.map((serviceId) => {
                        const service = services.find(
                          (s) => s.id === serviceId
                        );
                        return (
                          <span
                            key={serviceId}
                            className="px-3 py-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full text-sm shadow-sm"
                          >
                            {service?.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Project Description
                    </h3>
                    <p className="text-slate-700">{formData.projectDetails}</p>
                  </div>
                  {formData.existingWebsite && (
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">
                        Existing Website
                      </h3>
                      <p className="text-slate-700">
                        {formData.existingWebsite}
                      </p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">
                        Timeline
                      </h3>
                      <p className="text-slate-700">{formData.timeline}</p>
                    </div>
                    {formData.budgetRange && (
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">
                          Budget
                        </h3>
                        <p className="text-slate-700">{formData.budgetRange}</p>
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Contact Information
                    </h3>
                    <p className="text-slate-700">
                      {formData.contactInfo?.name}
                      <br />
                      {formData.contactInfo?.email}
                      {formData.contactInfo?.company && (
                        <>
                          <br />
                          {formData.contactInfo.company}
                        </>
                      )}
                      {formData.contactInfo?.phone && (
                        <>
                          <br />
                          {formData.contactInfo.phone}
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-blue-100">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              {currentStep < 5 ? (
                <Button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </Button>
              )}
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
