# AI Solutions Team Portfolio

React, Vite, and Tailwind CSS portfolio for an independent freelance technology team.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` to create the production build and `npm run lint` to check the source.

## Contact email delivery on Vercel

The contact form submits to the Vercel Function at `/api/contact`. The function sends the inquiry
through Resend; the Resend API key is used only on the server and is never included in the frontend.
The form sends a formatted email with the sender's email set as Reply-To. Inquiries are not stored
by this website.

Configure these environment variables in the Vercel project settings:

- `RESEND_API_KEY`: a Resend API key with permission to send email. Keep it secret.
- `INQUIRY_FROM_EMAIL`: a sender address verified in Resend, such as
  `Portfolio Inquiries <inquiries@your-verified-domain.com>`.
- `INQUIRY_TO_EMAIL`: optional recipient override. Defaults to `khalik2402@gmail.com`.

Verify the sender domain/address with Resend, add the variables to the Vercel environments you use,
and redeploy. Until `RESEND_API_KEY` and `INQUIRY_FROM_EMAIL` are configured, the form will clearly
report that delivery is not configured and provide a direct email link instead.

Use `vercel dev` to test the Vercel Function locally after configuring local environment variables.
The Vite-only development server does not run Vercel Functions.
