# Alshamal Recruiting website (شركة الشمال للاستقدام)

The website at https://www.shamalsaudi.com. Arabic first, with an English
version. Built with Next.js 14, TypeScript and Tailwind CSS. Helpers and
inquiries are stored in Supabase, and the site is hosted on Netlify.

## Change numbers, prices or countries

Everything that changes often is in one file: [`lib/site.ts`](lib/site.ts).

- `phones`: the numbers in the header, contact sections and footer, and whether
  each one takes WhatsApp, calls or both. The first WhatsApp number receives the
  messages from the buttons on the site.
- `countries`: name, flag, type of worker and fee. To add a country, add a round
  flag picture to `public/flags/` and a new entry here.
- `showFees`: set to `false` to hide every price.
- Working hours, address, commercial register and Instagram.

All other texts are in [`lib/translations.ts`](lib/translations.ts), in Arabic
and English.

Visitors only see helpers from the countries in `lib/site.ts`. Helpers from
other countries stay in the database and on the admin page.

## Put it on Netlify

1. In Netlify choose **Add new project**, then **Import an existing project**,
   then GitHub and this repository. Netlify reads `netlify.toml`, so the build
   settings are already filled in.
2. Before the first deploy, add these environment variables. The Supabase values
   are the same ones the site used before.

   | Name | Value |
   | --- | --- |
   | `SUPABASE_URL` | The project URL from Supabase |
   | `SUPABASE_SERVICE_ROLE_KEY` | The service role key from Supabase (secret) |
   | `SUPABASE_STORAGE_BUCKET` | `maid-photos` |
   | `ADMIN_PASSWORD` | A new, long password for `/admin` (secret) |

3. Deploy, then open the `netlify.app` address and check the site, the helpers
   page and `/admin`.
4. In **Domain management** add `www.shamalsaudi.com` and change the DNS records
   as Netlify shows.
5. When the domain opens the new site, remove the project from the old host.

## Admin page

`/admin` lists the inquiries that visitors send and lets you add, edit and delete
helpers. A login lasts 8 hours. Changing `ADMIN_PASSWORD` ends every open
session. Photos are made smaller in the browser before upload.

## Run it on a computer

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Put the variables from the table above in a file named `.env.local`, which is
never uploaded to GitHub. Without them the public pages still work, and the
helpers page shows its "list is being updated" message.

Other commands: `npm run build`, `npm run lint`, `npm run format`.
