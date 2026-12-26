export type SmtpConfig = {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  to: string;
  autoReply: boolean;
};

/** Read when needed, not when the module loads, so the build works without secrets. */
export function getSmtpConfig(): SmtpConfig | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO_EMAIL, MAIL_FROM, AUTO_REPLY } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO_EMAIL) return null;
  return {
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 465),
    user: SMTP_USER,
    pass: SMTP_PASS,
    from: MAIL_FROM || SMTP_USER,
    to: ENQUIRY_TO_EMAIL,
    autoReply: AUTO_REPLY !== "off",
  };
}

export const getSheetWebhook = (): string | null => process.env.GOOGLE_SHEET_WEBHOOK_URL || null;
