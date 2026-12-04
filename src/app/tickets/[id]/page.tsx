import React from "react";
import type { Metadata } from "next";
import { TicketChatRoom } from "@/components/tickets/TicketChatRoom";

export const metadata: Metadata = {
  title: "محادثة التذكرة المباشرة | Live Ticket Chat",
  description:
    "تواصل مباشرة ولحظياً مع مهندس الحلول المختص وتابع مراحل مشروعك في ركيزة للحلول الرقمية.",
};

export function generateStaticParams() {
  return [{ id: "_" }];
}

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TicketChatRoom ticketId={decodeURIComponent(id)} />;
}
