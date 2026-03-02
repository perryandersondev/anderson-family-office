interface ContactFormEmailProps {
    firstName: string
    lastName: string
    phone?: string
    email: string
    message: string
}

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

export function buildContactEmailHtml({
    firstName,
    lastName,
    phone,
    email,
    message,
}: ContactFormEmailProps): string {
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="background-color:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',sans-serif;margin:0;padding:0;">
  <div style="margin:0 auto;padding:40px 24px;max-width:560px;">
    <div style="margin-bottom:24px;">
      <h1 style="color:#D0B897;font-size:24px;font-weight:600;margin:0 0 8px 0;letter-spacing:0.5px;">
        A client wants to get in touch with you
      </h1>
      <p style="color:#9a8b6e;font-size:14px;margin:0;">
        ${escapeHtml(firstName)} ${escapeHtml(lastName)} wants to get in touch with you.
      </p>
    </div>

    <hr style="border-color:#2a2a2a;margin:24px 0;" />

    <div>
      <p style="color:#9a8b6e;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:20px 0 6px 0;">First Name</p>
      <p style="color:#FFCF8D;font-size:16px;margin:0 0 4px 0;line-height:1.5;">${escapeHtml(firstName)}</p>

      <p style="color:#9a8b6e;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:20px 0 6px 0;">Last Name</p>
      <p style="color:#FFCF8D;font-size:16px;margin:0 0 4px 0;line-height:1.5;">${escapeHtml(lastName)}</p>

      <p style="color:#9a8b6e;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:20px 0 6px 0;">Phone</p>
      <p style="color:#FFCF8D;font-size:16px;margin:0 0 4px 0;line-height:1.5;">${phone ? escapeHtml(phone) : 'Not provided'}</p>

      <p style="color:#9a8b6e;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:20px 0 6px 0;">Email</p>
      <p style="color:#FFCF8D;font-size:16px;margin:0 0 4px 0;line-height:1.5;">${escapeHtml(email)}</p>

      <p style="color:#9a8b6e;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin:20px 0 6px 0;">Message</p>
      <p style="color:#FFCF8D;font-size:16px;margin:0;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</p>
    </div>

    <hr style="border-color:#2a2a2a;margin:24px 0;" />

    <div style="margin-top:24px;">
      <p style="color:#6b6b6b;font-size:12px;margin:0;">
        Reply directly to this email to respond to ${escapeHtml(firstName)}.
      </p>
    </div>
  </div>
</body>
</html>`
}
