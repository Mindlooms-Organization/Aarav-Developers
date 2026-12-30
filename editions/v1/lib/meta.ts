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
    alternates: { canonical: "/v1" + path },
    openGraph: {
      title,
      description,
      url: "/v1" + path,
      images: ["/v1/social/" + path + ".jpg"],
    },
  };
}
