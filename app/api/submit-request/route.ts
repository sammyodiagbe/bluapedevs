import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ServiceRequest } from "@/lib/types";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body: ServiceRequest = await request.json();

    // Validate required fields
    if (
      !body.serviceTypes ||
      body.serviceTypes.length === 0 ||
      !body.projectDetails ||
      !body.timeline ||
      !body.contactInfo?.name ||
      !body.contactInfo?.email
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Format the email content
    const emailHtml = `
      <h2>New Service Request</h2>

      <h3>Selected Services:</h3>
      <ul>
        ${body.serviceTypes.map((service) => `<li>${service}</li>`).join("")}
      </ul>

      <h3>Project Details:</h3>
      <p>${body.projectDetails}</p>

      ${
        body.existingWebsite
          ? `<h3>Existing Website:</h3><p><a href="${body.existingWebsite}">${body.existingWebsite}</a></p>`
          : ""
      }

      <h3>Timeline:</h3>
      <p>${body.timeline}</p>

      ${
        body.budgetRange
          ? `<h3>Budget Range:</h3><p>${body.budgetRange}</p>`
          : ""
      }

      <h3>Contact Information:</h3>
      <p>
        <strong>Name:</strong> ${body.contactInfo.name}<br/>
        <strong>Email:</strong> ${body.contactInfo.email}<br/>
        ${body.contactInfo.company ? `<strong>Company:</strong> ${body.contactInfo.company}<br/>` : ""}
        ${body.contactInfo.phone ? `<strong>Phone:</strong> ${body.contactInfo.phone}<br/>` : ""}
      </p>

      ${
        body.additionalNotes
          ? `<h3>Additional Notes:</h3><p>${body.additionalNotes}</p>`
          : ""
      }
    `;

    // Send email using Resend
    await resend.emails.send({
      from: "BluapeDev <onboarding@resend.dev>", // Replace with your verified domain
      to: process.env.CONTACT_EMAIL || "contact@bluapedev.com",
      replyTo: body.contactInfo.email,
      subject: `New Service Request from ${body.contactInfo.name}`,
      html: emailHtml,
    });

    // Send confirmation email to client
    await resend.emails.send({
      from: "BluapeDev <onboarding@resend.dev>", // Replace with your verified domain
      to: body.contactInfo.email,
      subject: "We received your service request!",
      html: `
        <h2>Thank you for your service request!</h2>
        <p>Hi ${body.contactInfo.name},</p>
        <p>I've received your request and will review it carefully. You can expect to hear back from me within 24 hours with a detailed proposal and next steps.</p>
        <p>In the meantime, feel free to reach out if you have any questions.</p>
        <p>Best regards,<br/>BluapeDev</p>
      `,
    });

    return NextResponse.json(
      { message: "Request submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error submitting request:", error);
    return NextResponse.json(
      { error: "Failed to submit request" },
      { status: 500 }
    );
  }
}
