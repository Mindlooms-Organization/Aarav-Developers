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
    alternates: { canonical: "/v3" + path },
    openGraph: {
      title,
      description,
      url: "/v3" + path,
      images: ["/v3/social/" + path + ".jpg"],
    },
  };
}
