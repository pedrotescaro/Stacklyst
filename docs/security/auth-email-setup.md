# Sign-up, confirmation and password recovery

Sign-up uses `supabase.auth.signUp`, without administrative confirmation and without a secondary JWT before the ownership of the email is proven. Login offers password recovery and resending the confirmation. `/api/auth/confirm-email` only confirms with a valid OTP or hash; `action: resend` only sends another email.

## Supabase project configuration

1. In Authentication / Providers / Email, enable email confirmation. Configure a real SMTP service in Authentication / Email / SMTP to deliver messages to the product's users.
2. Configure the Site URL with the public HTTPS origin. Add to the Redirect URLs list the exact URLs `https://SEU-DOMINIO/api/auth/callback?next=/onboarding` and `https://SEU-DOMINIO/api/auth/callback?next=/reset-password`, in addition to the local development origins in use.
3. To allow links to be opened in another browser/device, customize the templates to verify the hash directly in the callback. The confirmation template must use `{{ .SiteURL }}/api/auth/callback?token_hash={{ .TokenHash }}&type=signup&next=/onboarding`. The recovery one must use `{{ .SiteURL }}/api/auth/callback?token_hash={{ .TokenHash }}&type=recovery&next=/reset-password`.

With the default PKCE template, the link is verified by code and depends on the browser that started the flow. The callback accepts both formats, validates the local destination and removes the tokens from the URL after verifying.

## Verification in the published environment

With an authorized test account, register an address, prove that the email arrives, try to log in before confirming, open the link, complete onboarding, log out, request recovery, open the new link, change the password and check that the old password fails. An expired or reused link must fail. Do not record the links or passwords in the evidence.

The reset endpoint requires a valid Supabase session and a signed HttpOnly proof, with recovery as its only purpose and a validity of 15 minutes. Only a verified recovery token or a PKCE code with `redirectType: recovery` issues that proof. A regular session does not enable the form or this endpoint. The application secret `JWT_SECRET`, already used by the product, must be configured in production.

The local automated tests cover the real call to the SDK contract, the confirmation boundaries, callbacks, rejection of an expired token, the absence of an administrative bypass, persistence per user and filtering of the feed before pagination. Arrival in the inbox and the SMTP configuration of the published environment require this external verification; the simulated tests are not that evidence.

Official references: [password recovery](https://supabase.com/docs/reference/javascript/auth-resetpasswordforemail), [SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client), [templates](https://supabase.com/docs/guides/auth/auth-email-templates) and [SMTP](https://supabase.com/docs/guides/auth/auth-smtp).
