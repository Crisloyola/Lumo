import { android } from "@/lib/site";

/**
 * Digital Asset Links: lets Android open links to this domain directly in the
 * Lumo app (App Links). Fill ANDROID_SHA256_FINGERPRINTS once the app is signed.
 */
export function GET() {
  const fingerprints = (process.env.ANDROID_SHA256_FINGERPRINTS ?? "")
    .split(",")
    .map((f) => f.trim().toUpperCase())
    .filter(Boolean);

  const body = fingerprints.length
    ? [
        {
          relation: ["delegate_permission/common.handle_all_urls"],
          target: { namespace: "android_app", package_name: android.packageName, sha256_cert_fingerprints: fingerprints },
        },
      ]
    : [];

  return Response.json(body);
}
