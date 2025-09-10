export const waitlistEmailTemplate = ({
  email,
}: {
  email: string;
}) => `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <title>Welcome to Simple IELTS</title>
  <!-- Preheader text: appears in inbox preview -->
  <meta name="x-preheader" content="You're on the waitlist for Simple IELTS — the easiest path to a higher IELTS score.">
  <style>
    /* Mobile tweaks for clients that support embedded CSS */
    @media screen and (max-width: 600px) {
      .container { width: 100% !important; }
      .p-24 { padding: 20px !important; }
      .btn { display: block !important; width: 100% !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#f6f7fb;">
  <!-- Full width background -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f6f7fb;">
    <tr>
      <td align="center" style="padding:24px;">
        <!-- Container -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" class="container" style="width:600px; max-width:100%; background-color:#ffffff; border-radius:12px; overflow:hidden;">
          <!-- Header / Logo -->
          <tr>
            <td align="center" style="padding:24px;">
              <div style="font-family:Arial,Helvetica,sans-serif; font-size:20px; color:#111827; font-weight:bold;">
                Simple IELTS
              </div>
            </td>
          </tr>

          <!-- Hero -->
          <tr>
            <td class="p-24" style="padding:0 24px 8px 24px;">
              <h1 style="margin:0 0 8px 0; font-family:Arial,Helvetica,sans-serif; font-size:24px; line-height:32px; color:#111827;">
                You’re on the waitlist! 🎉
              </h1>
            </td>
          </tr>

          <!-- Body copy -->
          <tr>
            <td class="p-24" style="padding:16px 24px 0 24px;">
              <p style="margin:0 0 12px 0; font-family:Arial,Helvetica,sans-serif; font-size:16px; line-height:24px; color:#374151;">
                Thanks for signing up for <strong>Simple IELTS</strong> — your easiest path to a higher IELTS score.
                You’ll be among the first to get access.
              </p>

              <p style="margin:0 0 8px 0; font-family:Arial,Helvetica,sans-serif; font-size:16px; line-height:24px; color:#374151;">
                What to expect:
              </p>
              <ul style="margin:0 0 16px 20px; padding:0; font-family:Arial,Helvetica,sans-serif; font-size:16px; line-height:24px; color:#374151;">
                <li style="margin-bottom:6px;">Full mock tests or focused practice by skill — Listening, Reading, Writing, Speaking.</li>
                <li style="margin-bottom:6px;">Instant feedback for Reading &amp; Listening with highlighted answers in the passage/transcript.</li>
                <li style="margin-bottom:6px;">Speaking &amp; Writing practice with feedback aligned to IELTS criteria.</li>
              </ul>

              <p style="margin:0 0 16px 0; font-family:Arial,Helvetica,sans-serif; font-size:16px; line-height:24px; color:#374151;">
                We’ll send a quick update as we get closer to launch. In the meantime, feel free to share this with a friend who’s preparing for IELTS.
              </p>

              <!-- CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 16px 0; width:100%;">
                <tr>
                  <td align="center" style="padding:8px 0;">
                    <a href="https://ielts-lilac.vercel.app/?ref=waitlist-share&utm_source=email&utm_medium=waitlist&utm_campaign=friend-share" class="btn"
                       style="background-color:#2563eb; text-align:center; color:#ffffff; display:inline-block; padding:14px 24px; text-decoration:none; font-family:Arial,Helvetica,sans-serif; font-size:16px; font-weight:600; border-radius:8px; box-shadow:0 1px 3px rgba(0,0,0,0.1);">
                      Share with a friend
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Secondary note -->
              <p style="margin:0 0 8px 0; text-align:center; font-family:Arial,Helvetica,sans-serif; font-size:13px; line-height:20px; color:#6b7280;">
                No spam — we’ll only email you about early access and product updates.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 24px;">
              <hr style="border:none; border-top:1px solid #e5e7eb; margin:16px 0;">
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="p-24" style="padding:0 24px 24px 24px;">
              <p style="margin:0 0 6px 0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:18px; color:#9ca3af;">
                Sent by Simple IELTS
              </p>
              <p style="margin:0; font-family:Arial,Helvetica,sans-serif; font-size:12px; line-height:18px; color:#9ca3af;">
                If this wasn’t you, you can <a href="https://ielts-lilac.vercel.app/unsubscribe/${email}" style="color:#6b7280; text-decoration:underline;">unsubscribe</a>.
              </p>
            </td>
          </tr>
        </table>
        <!-- /Container -->

        <!-- Preheader spacer for better preview truncation -->
        <div style="height:24px; line-height:24px; font-size:24px;">&nbsp;</div>
      </td>
    </tr>
  </table>
</body>
</html>
`;
