# Marina City World Cup 2026

Public page: `/`
Admin page: `/admin`
Default admin password: `marina2026`

Upload the folder contents to GitHub, then deploy on Vercel.

For real shared public predictions, create Supabase project, run `supabase/schema.sql`, and add Vercel environment variables:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- ADMIN_PASSWORD

If Supabase variables are not added, the website works as a demo on each device only.
