import nodemailer from "nodemailer";

// Resumes arrive base64-encoded in the JSON body; keep the decoded file well under
// Vercel's 4.5 MB request limit.
const MAX_RESUME_BYTES = 3 * 1024 * 1024;
const RESUME_TYPES = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = (value) => String(value).replace(/[\r\n]+/g, " ").trim();

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, phone, position, message, resume } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }

  const attachments = [];
  if (resume) {
    const ext = String(resume.filename || "").split(".").pop().toLowerCase();
    const contentType = RESUME_TYPES[ext];
    const content = typeof resume.data === "string" ? Buffer.from(resume.data, "base64") : null;
    if (!contentType || !content || content.length === 0) {
      return res.status(400).json({ error: "Resume must be a PDF or Word document" });
    }
    if (content.length > MAX_RESUME_BYTES) {
      return res.status(413).json({ error: "Resume must be 3 MB or smaller" });
    }
    const safeName = oneLine(name).replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "applicant";
    attachments.push({ filename: `${safeName}-resume.${ext}`, content, contentType });
  }

  const role = oneLine(position || "General Application");
  const fields = [
    ["Name", oneLine(name)],
    ["Email", oneLine(email)],
    ["Phone", phone ? oneLine(phone) : "Not provided"],
    ["Position", role],
    ["Resume", attachments.length ? "Attached" : "Not provided"],
  ];

  const transporter = nodemailer.createTransport({
    host: "smtp.office365.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"CPMT Careers" <${process.env.SMTP_USER}>`,
    to: process.env.CAREERS_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
    replyTo: { name: oneLine(name), address: oneLine(email) },
    subject: `Job Application: ${role} - ${oneLine(name)}`,
    text: [
      ...fields.map(([label, value]) => `${label}: ${value}`),
      ``,
      `Message:`,
      String(message),
    ].join("\n"),
    html: `
      <h2>New Job Application</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        ${fields.map(([label, value]) => `<tr><td style="padding: 8px; font-weight: bold; border-bottom: 1px solid #eee;">${label}</td><td style="padding: 8px; border-bottom: 1px solid #eee;">${escapeHtml(value)}</td></tr>`).join("\n        ")}
      </table>
      <h3 style="margin-top: 20px;">Message</h3>
      <p style="white-space: pre-wrap; background: #f9f9f9; padding: 16px; border-radius: 8px;">${escapeHtml(message)}</p>
    `,
    attachments,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Application email error:", error);
    return res.status(500).json({ error: "Failed to send application" });
  }
}
