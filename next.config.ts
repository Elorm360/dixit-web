import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;
const isLocalSupabase = supabaseUrl?.hostname === "127.0.0.1" || supabaseUrl?.hostname === "localhost";

const nextConfig: NextConfig = {
  // Collections became Explore (Nov 2026); keep old links working.
  async redirects() {
    return [
      { source: "/collections/menswear", destination: "/explore/menswear", permanent: true },
      { source: "/collections/womenswear", destination: "/explore/womenswear", permanent: true },
      { source: "/collections/:path*", destination: "/explore", permanent: true },
    ];
  },
  images: {
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl.origin}/storage/v1/object/public/**`)] : [],
    // Only needed when developing against a local Supabase.
    dangerouslyAllowLocalIP: isLocalSupabase,
  },
};

export default nextConfig;
