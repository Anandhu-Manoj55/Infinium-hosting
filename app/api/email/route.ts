import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
  const formData = await req.formData();

    const fname = formData.get("fname");
    const city = formData.get("city");
    const whatsapp = formData.get("whatsapp");
    const email = formData.get("email");
     const file = formData.get("cv") as File;

    let attachments: any[] = [];

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      attachments.push({
        filename: file.name,
        content: buffer,
      });
    }

    // 🔥 1. Send email to YOU
    
    const adminEmailResult = await resend.emails.send({
        
      from: "Infinium <onboarding@resend.dev>",
      to: process.env.ADMIN_EMAIL as string,
      
      subject: "New Affiliate Application",
      html: `
        <h2>New Application</h2>
        <p><b>Name:</b> ${fname}</p>
        <p><b>City:</b> ${city}</p>
        <p><b>WhatsApp:</b> ${whatsapp}</p>
        <p><b>Email:</b> ${email}</p>
      `,attachments
    });

    if (adminEmailResult.error) {
      console.error("Error sending admin email:", adminEmailResult.error);
    }

    // 🔥 2. Auto reply to USER (Temporarily disabled until domain is verified)
    /*
    const userEmailResult = await resend.emails.send({
      from: "Infinium <onboarding@resend.dev>",
      to: email as string,
      subject: "Application Received",
      html: `
        <h2>Thank you for applying</h2>
        <p>We’ve received your application.</p>
        <p>Our team will contact you within 2–3 days.</p>
      `,
    });

    if (userEmailResult.error) {
      console.error("Error sending user auto-reply:", userEmailResult.error);
    }
    */

    if (adminEmailResult.error) {
      return NextResponse.json({ 
        success: false, 
        error: "Failed to send email to admin", 
        details: adminEmailResult.error 
      }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}