// Receives enquiries from the contact form.
// TODO: connect an email or CRM service here (Resend, Nodemailer/SMTP, Zoho, Google Sheets, etc.).
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req) {
  try {
    const d = await req.json();
    if (d.company_website) return Response.json({ ok: true }); // honeypot tripped

    const name = String(d.name || "").trim();
    const email = String(d.email || "").trim();
    const message = String(d.message || "").trim();
    if (!name || !emailOk(email) || message.length < 5) {
      return Response.json({ ok: false, error: "Please enter your name, a valid email and a message." }, { status: 400 });
    }

    const enquiry = {
      name, email, message,
      phone: String(d.phone || "").trim(),
      organisation: String(d.organisation || "").trim(),
      service: String(d.service || "").trim(),
      receivedAt: new Date().toISOString(),
    };

    console.log("New enquiry:", enquiry); // replace with your email/CRM call
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
