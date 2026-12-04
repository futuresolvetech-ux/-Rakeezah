import React from "react";
import type { Metadata } from "next";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "خدماتنا الهندسية | Services",
  description:
    "استكشف خدمات ركيزة للحلول الرقمية في تطوير المنصات والتطبيقات، أنظمة ERP و SaaS، وكلاء الذكاء الاصطناعي والأتمتة، والأنظمة المكانية GIS في المملكة العربية السعودية.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
