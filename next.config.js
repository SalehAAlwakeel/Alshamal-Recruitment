/** @type {import('next').NextConfig} */
const supabaseUrl =
  process.env.SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://wcthffgiqvtomzhxybct.supabase.co"
let supabaseHostname = null
try {
  if (supabaseUrl) supabaseHostname = new URL(supabaseUrl).hostname
} catch {}

const nextConfig = {
  // Room for helper photos in the admin form (the default is 1 MB). Netlify
  // accepts about 6 MB per request; the form shrinks photos before upload.
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  images: {
    remotePatterns: supabaseHostname
      ? [
          {
            protocol: "https",
            hostname: supabaseHostname,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
  },
}

module.exports = nextConfig

