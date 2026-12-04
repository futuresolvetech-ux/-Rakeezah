import React from "react";
import type { Metadata } from "next";
import { TicketsHubClient } from "@/components/tickets/TicketsHubClient";

export const metadata: Metadata = {
  title: "طلباتي والتذاكر | My Tickets",
  description:
    "تابع حالة طلباتك ومحادثاتك المباشرة مع الفريق الهندسي في ركيزة للحلول الرقمية بدون الحاجة لإنشاء حساب.",
};

export default function TicketsPage() {
  return <TicketsHubClient />;
}
