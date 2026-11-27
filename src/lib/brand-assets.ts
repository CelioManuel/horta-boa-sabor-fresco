import logoAsset from "@/assets/horta-boa-logo.png.asset.json";

// The external installation cannot serve Lovable's asset gateway itself.
export const logoUrl = new URL(
  logoAsset.url,
  "https://id-preview--259c133b-6c6d-4c3a-826d-030fefd4fab5.lovable.app",
).href;