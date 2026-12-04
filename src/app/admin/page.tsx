import React from "react";
import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "لوحة التذاكر والمحادثات | Admin Desk",
  description:
    "مركز إدارة تذاكر العملاء والمحادثات الفورية وتحديث مراحل العقود والطلبات في ركيزة للحلول الرقمية.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
