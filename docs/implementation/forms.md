# Forms & Backend Integrations

Slatehouse provides three server-validated API endpoints using Zod (`src/lib/schemas.ts`):

- `POST /api/inquiry`: Validates project inquiries, applies honeypot filtering and in-memory IP rate limiting (10 requests/minute per IP), and returns a deterministic development reference ID.
- `POST /api/newsletter`: Validates email dispatch subscriptions with honeypot protection.
- `POST /api/careers`: Validates demo career applications including URL format checking.

## Development Mode Notice

External email delivery (SMTP, Resend, Postmark) and recruiting ATS webhooks are not configured in this local workspace. All forms honestly report development-mode validation status and never claim an external email was sent.

## Protected Route

`/protected` is a clearly labeled non-authenticating UI demonstration only. Do not place confidential media behind client-side state.
