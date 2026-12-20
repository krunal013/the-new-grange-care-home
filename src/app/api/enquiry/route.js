import { Resend } from "resend";
import Logo from "../../../../public/assets/images/Brand/butterfly.png"

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
const { turnstileToken, ...fields } = await req.json();

// Escape everything typed by visitors before it goes into the email HTML.
const escapeHtml = (value) =>
  String(value ?? "")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const formType = escapeHtml(fields.formType);
const fullName = escapeHtml(fields.fullName);
const email = escapeHtml(fields.email);
const phone = escapeHtml(fields.phone);
const preferredContact = escapeHtml(fields.preferredContact);
const reason = escapeHtml(fields.reason);
const message = escapeHtml(fields.message);

// Answers that only the visit and availability forms ask for.
const visitDate = new Date(`${fields.preferredDate}T12:00:00Z`);
const extraRows = [
  [
    "Preferred Visit Date",
    isNaN(visitDate)
      ? ""
      : visitDate.toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        }),
  ],
  ["Preferred Visit Time", escapeHtml(fields.preferredTime)],
  ["Number of Visitors", escapeHtml(fields.visitors)],
  ["Care Needed For", escapeHtml(fields.careFor)],
  ["When Care Is Needed", escapeHtml(fields.timeframe)],
]
  .filter(([, value]) => value)
  .map(
    ([label, value]) => `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#ffffff;">${label}</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#ffffff;">${value}</td>
            </tr>`
  )
  .join("");

if (!fullName || (!email && !phone)) {
  return Response.json(
    {
      success: false,
      message: "Please give your name and a phone number or email address.",
    },
    {
      status: 400,
    }
  );
}

// Verify Cloudflare Turnstile

if (!turnstileToken) {
  return Response.json(
    {
      success: false,
      message: "Please complete the security check.",
    },
    {
      status: 400,
    }
  );
}

const verifyResponse = await fetch(
  "https://challenges.cloudflare.com/turnstile/v0/siteverify",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY,
      response: turnstileToken,
    }),
  }
);

const verification = await verifyResponse.json();

if (!verification.success) {
  return Response.json(
    {
      success: false,
      message: "Security verification failed.",
    },
    {
      status: 400,
    }
  );
}

let enquirySubject = "New Website Enquiry";

switch (formType) {
  case "home-hero":
    enquirySubject = "New Enquiry - Received from Home Page";
    break;

  case "brochure-download":
    enquirySubject = "Brochure Downloaded from website";
    break;

  case "about-page":
    enquirySubject = "New Enquiry - Received from About Page";
    break;

  case "book-visit":
    enquirySubject = "Book a Visit - New Viewing Enquiry from Website";
    break;

  case "check-availability":
    enquirySubject = "Check Availability - New Enquiry from Website";
    break;

  case "contact-page":
    enquirySubject = "New Enquiry - Received from Contact Page";
    break;

  default:
    enquirySubject = "New Website Enquiry";
}

// Email 1 - Website enquiry
const { error } = await resend.emails.send({
  from: "The New Grange <website@thenewgrange-dementiacarehome.co.uk>",
  // to: ["krunalmistry13000@gmail.com"],
  to: ["info@thenewgrange-dementiacarehome.co.uk"],
  subject: enquirySubject,

  html: `
    <div style="font-family:Georgia,'Times New Roman',serif;background:#ffffff;margin:0;padding:0;">

      <!-- Full-width purple header -->
      <div style="background:#6b21a8;padding:28px 40px;">
        <p style="color:#e9d5ff;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 6px;">The New Grange Dementia Care Home</p>
        <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:700;letter-spacing:0.3px;">New Enquiry Received</h1>
        <p style="color:#d8b4fe;margin:6px 0 0;font-size:13px;font-family:Arial,sans-serif;">${enquirySubject}</p>
      </div>

      <!-- Thin accent line -->
      <div style="height:3px;background:#9333ea;"></div>

      <!-- Body -->
      <div style="padding:36px 40px;background:#ffffff;">
        <p style="color:#6b7280;font-size:13px;font-family:Arial,sans-serif;margin:0 0 28px;line-height:1.6;">A new enquiry has been submitted via the website. Please find the details below.</p>

        <!-- Table -->
        <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;">
          <thead>
            <tr style="background:#6b21a8;">
              <th style="padding:13px 20px;color:#ffffff;font-size:12px;font-weight:600;text-align:left;width:36%;letter-spacing:0.5px;text-transform:uppercase;">Field</th>
              <th style="padding:13px 20px;color:#ffffff;font-size:12px;font-weight:600;text-align:left;letter-spacing:0.5px;text-transform:uppercase;">Details</th>
            </tr>
          </thead>
          <tbody>

            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#fbf8ff;">Form Source</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#fbf8ff;">${formType || "Unknown"}</td>
            </tr>

            ${fullName ? `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#ffffff;">Full Name</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#ffffff;">${fullName}</td>
            </tr>` : ""}

            ${email ? `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#fbf8ff;">Email Address</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#fbf8ff;">${email}</td>
            </tr>` : ""}

            ${phone ? `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#ffffff;">Phone Number</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#ffffff;">${phone}</td>
            </tr>` : ""}

            ${preferredContact ? `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#fbf8ff;">Preferred Contact</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#fbf8ff;">${preferredContact}</td>
            </tr>` : ""}

            ${reason ? `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;border-bottom:1px solid #ede9f6;background:#ffffff;">Reason for Enquiry</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;border-bottom:1px solid #ede9f6;background:#ffffff;">${reason}</td>
            </tr>` : ""}

            ${extraRows}

            ${message ? `
            <tr>
              <td style="padding:13px 20px;color:#6b21a8;font-size:13px;font-weight:600;background:#fbf8ff;">Message</td>
              <td style="padding:13px 20px;color:#374151;font-size:13px;background:#fbf8ff;">${message}</td>
            </tr>` : ""}

          </tbody>
        </table>
      </div>

      <!-- Footer -->
      <div style="border-top:1px solid #ede9f6;padding:20px 40px;background:#ffffff;">
        <p style="color:#9ca3af;font-size:11px;font-family:Arial,sans-serif;margin:0;">This is an automated notification from The New Grange website. Please do not reply to this email.</p>
      </div>

    </div>
  `,
});

// Resend reports failures in `error` instead of throwing, so check it or the
// visitor would be thanked for an enquiry nobody received.
if (error) throw new Error(error.message);

// Email 2 - Thank You Email (only possible when an email address was given)
if (email) await resend.emails.send({
   from: "The New Grange <website@thenewgrange-dementiacarehome.co.uk>",
  to: [email],
  subject:
    formType === "brochure-download"
      ? "Thank you for downloading the brochure"
      : "Thank You for Contacting The New Grange",

  html:
    formType === "brochure-download"
      ? `
    <div style="font-family:Georgia,'Times New Roman',serif;background:#ffffff;margin:0;padding:0;">

      <!-- Full-width purple header -->
      <div style="background:#6b21a8;padding:28px 40px;">
        <p style="color:#e9d5ff;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 6px;font-family:Arial,sans-serif;">The New Grange Dementia Care Home</p>
        <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:700;letter-spacing:0.3px;">Thank You for Your Download</h1>
      </div>

      <!-- Thin accent line -->
      <div style="height:3px;background:#9333ea;"></div>

      <!-- Body -->
      <div style="padding:40px 40px 32px;background:#ffffff;">
        <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 18px;font-family:Arial,sans-serif;">
          Thank you for requesting our brochure. We hope it gives you a clear and comforting picture of the care and warmth we provide at The New Grange.
        </p>
        <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 32px;font-family:Arial,sans-serif;">
          A member of our team will be in touch shortly if you have any further questions.
        </p>

        <!-- Divider -->
        <div style="border-top:1px solid #ede9f6;margin-bottom:28px;"></div>

        <!-- CTA note -->
        <p style="color:#6b21a8;font-size:13px;font-family:Arial,sans-serif;margin:0 0 28px;line-height:1.6;">
          <strong>Need to speak with someone sooner?</strong><br />
          <span style="color:#6b7280;font-weight:400;">Feel free to contact us directly and we will be happy to help.</span>
        </p>

        <p style="color:#6b7280;font-size:14px;margin:0;line-height:1.7;font-family:Arial,sans-serif;">
          Warm regards,<br />
          <strong style="color:#6b21a8;">The New Grange Team</strong>
        </p>
      </div>

      <!-- Footer -->
      <div style="border-top:1px solid #ede9f6;padding:20px 40px;background:#ffffff;">
        <p style="color:#9ca3af;font-size:11px;font-family:Arial,sans-serif;margin:0;">© The New Grange Dementia Care Home. All rights reserved.</p>
      </div>

    </div>
  `
      : `
    <div style="font-family:Georgia,'Times New Roman',serif;background:#ffffff;margin:0;padding:0;">

      <!-- Full-width purple header -->
      <div style="background:#6b21a8;padding:28px 40px;">
        <p style="color:#e9d5ff;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 6px;font-family:Arial,sans-serif;">The New Grange Dementia Care Home</p>
        <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:700;letter-spacing:0.3px;">Thank You for Your Enquiry</h1>
      </div>

      <!-- Thin accent line -->
      <div style="height:3px;background:#9333ea;"></div>

      <!-- Body -->
      <div style="padding:40px 40px 32px;background:#ffffff;">
        <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 18px;font-family:Arial,sans-serif;">
          Dear <strong style="color:#6b21a8;">${fullName}</strong>,
        </p>
        <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 18px;font-family:Arial,sans-serif;">
          Thank you for reaching out to The New Grange. We have received your enquiry and a member of our dedicated team will be in touch with you shortly.
        </p>
        <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 32px;font-family:Arial,sans-serif;">
          We understand how important finding the right care is, and we are here to guide you every step of the way.
        </p>

        <!-- Divider -->
        <div style="border-top:1px solid #ede9f6;margin-bottom:28px;"></div>

        <!-- Confirmation note -->
        <p style="color:#6b7280;font-size:13px;font-family:Arial,sans-serif;margin:0 0 4px;">We will respond to your enquiry at:</p>
        <p style="color:#6b21a8;font-size:15px;font-weight:700;font-family:Arial,sans-serif;margin:0 0 32px;">${email}</p>

        <p style="color:#6b7280;font-size:14px;margin:0;line-height:1.7;font-family:Arial,sans-serif;">
          Warm regards,<br />
          <strong style="color:#6b21a8;">The New Grange Team</strong>
        </p>
      </div>

      <!-- Footer -->
      <div style="border-top:1px solid #ede9f6;padding:20px 40px;background:#ffffff;">
        <p style="color:#9ca3af;font-size:11px;font-family:Arial,sans-serif;margin:0;">© The New Grange Dementia Care Home. All rights reserved.</p>
      </div>

    </div>
  `,
});

    return Response.json({
      success: true,
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}