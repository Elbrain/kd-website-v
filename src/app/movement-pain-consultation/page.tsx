import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { serviceImages } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

const service = getService("movement-pain-consultation")!;

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/movement-pain-consultation/",
  ogImage: serviceImages["movement-pain-consultation"],
});

export default function Page() {
  return <ServicePage slug="movement-pain-consultation" />;
}
