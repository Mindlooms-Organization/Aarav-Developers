import type { Metadata } from "next";
export function meta(
  path: string,
  name: string,
  description: string,
): Metadata {
  const title = name + " | Arav Contracts Limited";
  return {
    title,
    description,
    alternates: { canonical: "/v2" + path },
    openGraph: {
      title,
      description,
      url: "/v2" + path,
      images: ["/v2/social/" + path + ".jpg"],
    },
  };
}
