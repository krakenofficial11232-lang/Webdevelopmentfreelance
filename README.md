# WEBnex

A stateless, Vercel-ready agency website. No application database or server-side message archive is used.

## Website

- Home, About, Services, Portfolio concepts, Pricing, Contact, and Request pages.
- Responsive dark design, SEO metadata, sitemap, robots rules, and security headers.
- Contact queries and project requests are sent to the configured business inbox through Resend. Clients also receive a matching branded confirmation email.
- Portfolio concepts are labelled as demos. There are no invented clients, testimonials, or results.

There is no in-site admin dashboard or query history. Replies and follow-up happen through the configured business inbox. Website content is maintained in the source files.

## Local development

Requirements: Node.js 22 or newer.

1. Copy `.env.example` to `.env.local`.
2. Set the business email and Resend variables below. The sender must be on a domain verified with Resend.
3. Run `npm install` and `npm run dev`.
4. Open `http://localhost:3000`.

## GitHub and Vercel deployment

1. Push the repository from VS Code. `.env.example` is a safe template; `.env.local` is ignored and must not be committed.
2. Import the GitHub repository into Vercel. Use the Next.js preset and default build command, `npm run build`.
3. Set these variables in Vercel Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` — final HTTPS site URL
   - `NEXT_PUBLIC_BUSINESS_EMAIL` and `BUSINESS_EMAIL` — business inbox receiving enquiries
   - `RESEND_FROM_EMAIL` — sender address on a domain verified in Resend
   - `RESEND_API_KEY` — Resend API key
4. Deploy, then test the public pages and email forms.

Email forms show a configuration error until the Resend variables are set correctly. The website does not save form submissions. Resend handles email delivery and keeps its own provider records under its service policies.

## Form security

- The server checks same-origin requests and JSON content type, streams at most 12 KB per submission, validates every field, and rejects markup, script/template fragments, common shell commands, SQL injection patterns, and control characters.
- User content is HTML-escaped in both branded email templates and is never evaluated as code or inserted into a command.
- A honeypot field filters basic bots. Before launch, add a Vercel Firewall rate-limit rule for `/api/contact` to limit repeated requests without adding a database.
- These checks reduce common injection and spam attempts; no public form can guarantee that every malicious request is blocked.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata and sitemap |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Public contact address displayed on the website |
| `BUSINESS_EMAIL` | Recipient inbox for contact and project enquiries |
| `RESEND_FROM_EMAIL` | Verified sender identity used by Resend |
| `RESEND_API_KEY` | Server-only Resend credential for email delivery |

Keep `RESEND_API_KEY` server-only. Don’t prefix it with `NEXT_PUBLIC_` or commit `.env.local`.

## Commands

- `npm run dev` — local development
- `npm run build` — production build
- `npm run lint` — lint source
- `npm test` — run validation tests
