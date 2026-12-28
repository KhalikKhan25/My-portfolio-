const projectTypes = new Set([
  "Machine Learning",
  "Data Science",
  "Generative AI",
  "Agentic AI",
  "RAG-Based Application",
  "AI Chatbot",
  "Data Analytics",
  "Data Engineering",
  "Backend Development",
  "Python Development",
  "Java Development",
  "UI Development",
  "Other",
]);

const budgets = new Set([
  "",
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Let's Discuss",
]);

const timelines = new Set(["", "Within 1 Week", "2–4 Weeks", "1–2 Months", "Flexible"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recipientEmail = "khalik2402@gmail.com";

function respond(res, status, payload) {
  return res.status(status).json(payload);
}

function isText(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function emailHtml(inquiry) {
  const rows = [
    ["Full name", inquiry.fullName],
    ["Email", inquiry.email],
    ["Company", inquiry.companyName || "Not provided"],
    ["Project type", inquiry.projectType],
    ["Estimated budget", inquiry.budget || "Not provided"],
    ["Expected timeline", inquiry.timeline || "Not provided"],
  ]
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #e2e8f0">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return `<div style="font-family:Arial,sans-serif;color:#172033;line-height:1.6"><h2>New project inquiry</h2><table style="border-collapse:collapse;width:100%;max-width:680px">${rows}</table><h3>Project description</h3><p style="white-space:pre-wrap">${escapeHtml(inquiry.description)}</p><p style="color:#64748b;font-size:12px">Sent through the AI Solutions Team portfolio contact form.</p></div>`;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return respond(res, 405, { error: "Method not allowed." });
  }

  const origin = req.headers.origin;
  const requestHost = req.headers["x-forwarded-host"] || req.headers.host;
  if (origin && requestHost) {
    try {
      if (new URL(origin).host !== requestHost.split(",")[0].trim()) {
        return respond(res, 403, { error: "This inquiry could not be accepted." });
      }
    } catch {
      return respond(res, 400, { error: "Please submit a valid project inquiry." });
    }
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength > 12000) {
    return respond(res, 413, { error: "The inquiry is too large. Please shorten the description." });
  }

  const body =
    typeof req.body === "string"
      ? (() => {
          try {
            return JSON.parse(req.body);
          } catch {
            return null;
          }
        })()
      : req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return respond(res, 400, { error: "Please submit a valid project inquiry." });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return respond(res, 400, { error: "Please check the inquiry fields and try again." });
  }

  const inquiry = {
    fullName: typeof body.fullName === "string" ? body.fullName.trim() : "",
    email: typeof body.email === "string" ? body.email.trim() : "",
    companyName: typeof body.companyName === "string" ? body.companyName.trim() : "",
    projectType: typeof body.projectType === "string" ? body.projectType : "",
    budget: typeof body.budget === "string" ? body.budget : "",
    timeline: typeof body.timeline === "string" ? body.timeline : "",
    description: typeof body.description === "string" ? body.description.trim() : "",
  };

  if (
    !isText(inquiry.fullName, 120) ||
    !isText(inquiry.email, 254) ||
    !emailPattern.test(inquiry.email) ||
    inquiry.companyName.length > 160 ||
    !projectTypes.has(inquiry.projectType) ||
    !budgets.has(inquiry.budget) ||
    !timelines.has(inquiry.timeline) ||
    !isText(inquiry.description, 5000)
  ) {
    return respond(res, 400, { error: "Please check the inquiry fields and try again." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !from) {
    return respond(res, 503, {
      error: "Email delivery is not configured yet. Please contact us directly by email.",
    });
  }

  const emailText = [
    "New project inquiry",
    "",
    `Full name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Company: ${inquiry.companyName || "Not provided"}`,
    `Project type: ${inquiry.projectType}`,
    `Estimated budget: ${inquiry.budget || "Not provided"}`,
    `Expected timeline: ${inquiry.timeline || "Not provided"}`,
    "",
    "Project description:",
    inquiry.description,
  ].join("\n");

  let providerResponse;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.INQUIRY_TO_EMAIL || recipientEmail],
        reply_to: inquiry.email,
        subject: `New project inquiry: ${inquiry.projectType}`,
        text: emailText,
        html: emailHtml(inquiry),
      }),
      signal: AbortSignal.timeout(10000),
    });
  } catch (error) {
    console.error("Inquiry email provider request failed.", error.name || "UnknownError");
    return respond(res, 502, {
      error: "We couldn’t send your inquiry right now. Please try again or email us directly.",
    });
  }

  if (!providerResponse.ok) {
    console.error("Inquiry email provider rejected the request.", providerResponse.status);
    return respond(res, 502, {
      error: "We couldn’t send your inquiry right now. Please try again or email us directly.",
    });
  }

  return respond(res, 200, { message: "Your inquiry was sent successfully." });
}
