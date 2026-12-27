import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Umut Ayhan — Backend Developer & Data Analyst",
    short_name: "Umut Ayhan",
    description:
      "Python, Django, SQL ve PostgreSQL odaklı yazılım geliştirme ve veri otomasyon portföyü.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070d",
    theme_color: "#05070d",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
