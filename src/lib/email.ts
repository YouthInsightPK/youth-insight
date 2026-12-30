import "server-only";

// Transactional email via Resend (https://resend.com). We call the REST API
// directly so there is no extra dependency. Everything degrades gracefully:
// when RESEND_API_KEY is absent, sends are skipped and the caller falls back
// to showing the code on screen.
//
// Required env (set these in your hosting provider, e.g. Vercel):
//   RESEND_API_KEY   - API key from the Resend dashboard
//   EMAIL_FROM       - verified sender, e.g. "Youth Insight <noreply@youthinsightpk.org>"
//                      (defaults to Resend's shared onboarding address for testing)

const RESEND_API_KEY = process.env.RESEND_API_KEY ?? "";
const EMAIL_FROM =
  process.env.EMAIL_FROM ?? "Youth Insight <info@youthinsightpk.org>";

export function isEmailConfigured(): boolean {
  return Boolean(RESEND_API_KEY);
}

export type EmailResult = { sent: boolean; reason?: string };

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}): Promise<EmailResult> {
  if (!RESEND_API_KEY) return { sent: false, reason: "not_configured" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [opts.to],
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error("[email] Resend send failed", res.status, body);
      return { sent: false, reason: `http_${res.status}` };
    }
    return { sent: true };
  } catch (e) {
    console.error("[email] send error", e);
    return { sent: false, reason: "exception" };
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendRegistrationCodeEmail(
  to: string,
  code: string,
  fullName?: string,
): Promise<EmailResult> {
  const first = fullName?.trim() ? fullName.trim().split(/\s+/)[0] : "there";
  const name = escapeHtml(first);
  const subject = `Your Youth Insight registration code: ${code}`;

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f0f6f6;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f0f6f6;padding:32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,0.06);">
            <tr>
              <td style="background:#0f5e5e;padding:24px 32px;">
                <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:.3px;">Youth Insight</span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 16px;font-size:16px;color:#0f172a;">Hi ${name},</p>
                <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475569;">
                  Thanks for signing up. Enter the code below on the sign-up confirmation
                  screen to complete your registration.
                </p>
                <div style="margin:0 0 24px;padding:20px;text-align:center;background:#f0f6f6;border:1px dashed #5aa6a6;border-radius:12px;">
                  <div style="font-size:12px;text-transform:uppercase;letter-spacing:.14em;color:#64748b;margin-bottom:8px;">Your registration code</div>
                  <div style="font-size:30px;font-weight:800;letter-spacing:.2em;color:#0f5e5e;font-family:Menlo,Consolas,monospace;">${escapeHtml(code)}</div>
                </div>
                <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#94a3b8;">
                  Your application will be reviewed by our team, and you'll be able to
                  log in once it's approved.
                </p>
                <p style="margin:0;font-size:13px;line-height:1.6;color:#94a3b8;">
                  If you didn't request this, you can safely ignore this email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;">
                <span style="font-size:12px;color:#94a3b8;">&copy; Youth Insight &middot; Islamabad &amp; Rawalpindi</span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = `Hi ${first},

Thanks for signing up to Youth Insight.

Your registration code is: ${code}

Enter it on the sign-up confirmation screen to complete your registration.
Your application will be reviewed by our team, and you'll be able to log in once it's approved.

If you didn't request this, you can ignore this email.

- Youth Insight`;

  return sendEmail({ to, subject, html, text });
}
