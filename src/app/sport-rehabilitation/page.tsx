import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { getService } from "@/data/services";
import { serviceImages } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

const service = getService("sport-rehabilitation")!;

export const metadata: Metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: "/sport-rehabilitation/",
  ogImage: serviceImages["sport-rehabilitation"],
});

export default function Page() {
  return <ServicePage slug="sport-rehabilitation" />;
}
