export interface NotificationPayload {
  registrationNumber: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  socialHandle: string | null;
  preferredExperiences: string[];
}

export interface NotificationResult {
  configured: boolean;
  adminNotified: boolean;
  userNotified: boolean;
}

/**
 * Email Notification Integration Point (Resend HTTPS API)
 *
 * Required environment variables to activate live transactional emails:
 * - RESEND_API_KEY: API key from Resend (re_...)
 * - NOTIFICATION_FROM_EMAIL: Verified sender address (e.g. "NRX.DISTRICT <access@nrxdistrict.com>")
 * - ADMIN_NOTIFICATION_EMAIL: Administrator inbox for new registration alerts (e.g. "vaishwik@nrxdistrict.com")
 *
 * When not configured, this module returns `{ configured: false, adminNotified: false, userNotified: false }`
 * transparently and never claims emails were sent.
 */
export async function dispatchFoundingAccessNotifications(
  payload: NotificationPayload
): Promise<NotificationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.NOTIFICATION_FROM_EMAIL?.trim();
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL?.trim();

  if (!apiKey || !fromEmail) {
    return {
      configured: false,
      adminNotified: false,
      userNotified: false,
    };
  }

  let adminNotified = false;
  let userNotified = false;

  const experiencesList = payload.preferredExperiences.join(", ");

  // 1. User Confirmation Email
  try {
    const userRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [payload.email],
        subject: `FOUNDING ACCESS CONFIRMED — ${payload.registrationNumber} | NRX.DISTRICT`,
        html: `
          <div style="background:#111311;color:#F1F0E8;font-family:sans-serif;padding:36px;max-width:600px;margin:0 auto;border:1px solid #292D29;">
            <div style="color:#B7F529;font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;">NRX.DISTRICT · SOMAJIGUDA, HYDERABAD</div>
            <h1 style="margin:16px 0 8px;font-size:24px;letter-spacing:0.04em;text-transform:uppercase;color:#F1F0E8;">FOUNDING ACCESS CONFIRMED</h1>
            <p style="color:#858B83;font-size:14px;line-height:1.6;">Thank you, ${escapeHtml(payload.fullName)}. Your registration has been recorded in the NRX.DISTRICT Founding Access registry.</p>
            <div style="margin:24px 0;padding:18px;background:#181B18;border-left:3px solid #B7F529;">
              <div style="font-size:11px;color:#858B83;letter-spacing:0.2em;text-transform:uppercase;">REGISTRATION ID</div>
              <div style="font-size:20px;font-weight:800;color:#B7F529;margin-top:4px;font-family:monospace;">${escapeHtml(payload.registrationNumber)}</div>
              <div style="font-size:12px;color:#F1F0E8;margin-top:12px;">Selected Experiences: ${escapeHtml(experiencesList)}</div>
            </div>
            <p style="color:#F1F0E8;font-size:13px;font-weight:600;">Welcome to the NRX founding community.</p>
            <div style="margin-top:28px;padding-top:16px;border-top:1px solid #292D29;font-size:10px;color:#858B83;letter-spacing:0.2em;text-transform:uppercase;">POWERED BY NOLAG · BY NRX</div>
          </div>
        `,
      }),
    });
    userNotified = userRes.ok;
  } catch {
    userNotified = false;
  }

  // 2. Administrator Notification Email
  if (adminEmail) {
    try {
      const adminRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [adminEmail],
          subject: `[NEW FOUNDING ACCESS] ${payload.registrationNumber} — ${payload.fullName}`,
          html: `
            <div style="background:#111311;color:#F1F0E8;font-family:sans-serif;padding:28px;border:1px solid #292D29;">
              <h2 style="color:#B7F529;margin:0 0 16px;text-transform:uppercase;">New Founding Access Registration</h2>
              <p><strong>Registration ID:</strong> ${escapeHtml(payload.registrationNumber)}</p>
              <p><strong>Name:</strong> ${escapeHtml(payload.fullName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
              <p><strong>Phone:</strong> ${escapeHtml(payload.phoneNumber)}</p>
              <p><strong>Social Handle:</strong> ${escapeHtml(payload.socialHandle || "—")}</p>
              <p><strong>Selected Gaming Experiences:</strong> ${escapeHtml(experiencesList)}</p>
            </div>
          `,
        }),
      });
      adminNotified = adminRes.ok;
    } catch {
      adminNotified = false;
    }
  }

  return {
    configured: true,
    adminNotified,
    userNotified,
  };
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
