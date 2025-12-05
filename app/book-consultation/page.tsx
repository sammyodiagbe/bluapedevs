"use client";

import { useEffect } from "react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { Clock, Video, MessageSquare } from "lucide-react";

export default function BookConsultationPage() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
      {/* Hero */}
      <Section background="white" padding="md">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-6">
            Book a Free Consultation
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Schedule a call to discuss your project requirements, timeline, and
            budget. No commitment required.
          </p>
        </div>
      </Section>

      {/* What to Expect */}
      <Section background="gray" padding="md">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-8 text-center">
            What to Expect
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card padding="lg" className="border-blue-100">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl mb-4 shadow-lg shadow-blue-500/30">
                  <Clock className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  15-30 Minutes
                </h3>
                <p className="text-slate-600">
                  Quick intro call to understand your needs and answer initial
                  questions.
                </p>
              </div>
            </Card>

            <Card padding="lg" className="border-blue-100">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl mb-4 shadow-lg shadow-blue-500/30">
                  <Video className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Video or Phone
                </h3>
                <p className="text-slate-600">
                  Choose your preferred method - Google Meet, Zoom, or phone
                  call.
                </p>
              </div>
            </Card>

            <Card padding="lg" className="border-blue-100">
              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl mb-4 shadow-lg shadow-blue-500/30">
                  <MessageSquare className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  No Pressure
                </h3>
                <p className="text-slate-600">
                  Casual conversation to see if we&apos;re a good fit. No sales
                  pitch.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      {/* Calendly Embed */}
      <Section background="white" padding="lg">
        <div className="max-w-4xl mx-auto">
          <Card padding="sm">
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/sammiodiagbe/30min?hide_event_type_details=1&hide_gdpr_banner=1"
              style={{ minWidth: "320px", height: "700px" }}
            />
          </Card>
        </div>
      </Section>

      {/* Preparation Tips */}
      <Section background="gray" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-8 text-center">
            Prepare for Your Call
          </h2>
          <Card padding="lg" className="border-blue-100">
            <div className="space-y-4 text-slate-700">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  1. Define Your Goals
                </h3>
                <p>
                  Have a clear idea of what you want to achieve. What problem
                  are you trying to solve? What&apos;s your desired outcome?
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  2. Know Your Timeline
                </h3>
                <p>
                  When do you need the project completed? Are there any hard
                  deadlines or important dates?
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  3. Set Budget Expectations
                </h3>
                <p>
                  Having a rough budget range helps ensure we&apos;re discussing
                  feasible solutions from the start.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  4. Gather Reference Materials
                </h3>
                <p>
                  If you have examples of designs you like, competitor websites,
                  or existing project materials, have them ready to share.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
