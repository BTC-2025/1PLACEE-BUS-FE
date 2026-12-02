"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useQuickSidebarStore } from "@/stores/quickSidebarStore";

const QuickSideRail = dynamic(
  () => import("@/components/layout/QuickSideRail").then((mod) => mod.QuickSideRail),
  { ssr: false }
);
const CalendarPanel = dynamic(
  () => import("@/components/layout/CalendarPanel").then((mod) => mod.CalendarPanel),
  { ssr: false }
);
const CalculatorPanel = dynamic(
  () => import("@/components/layout/CalculatorPanel").then((mod) => mod.CalculatorPanel),
  { ssr: false }
);
const BetaPanel = dynamic(
  () => import("@/components/layout/BetaPanel").then((mod) => mod.BetaPanel),
  { ssr: false }
);
const ContactsPanel = dynamic(
  () => import("@/components/layout/ContactsPanel").then((mod) => mod.ContactsPanel),
  { ssr: false }
);
const NotesPanel = dynamic(
  () => import("@/components/layout/NotesPanel").then((mod) => mod.NotesPanel),
  { ssr: false }
);
const CustomizeBarPanel = dynamic(
  () => import("@/components/layout/CustomizeBarPanel").then((mod) => mod.CustomizeBarPanel),
  { ssr: false }
);
const VirtualKeyboardModal = dynamic(
  () => import("@/components/layout/VirtualKeyboardModal").then((mod) => mod.VirtualKeyboardModal),
  { ssr: false }
);

export const BittoolShell: React.FC = () => {
  const activePanel = useQuickSidebarStore((state) => state.activePanel);

  return (
    <>
      {activePanel === "beta" && <BetaPanel />}
      {activePanel === "calendar" && <CalendarPanel />}
      {activePanel === "calculator" && <CalculatorPanel />}
      {activePanel === "users" && <ContactsPanel />}
      {activePanel === "notes" && <NotesPanel />}
      {activePanel === "customize" && <CustomizeBarPanel />}
      {activePanel === "shortcuts" && <VirtualKeyboardModal />}
      <QuickSideRail />
    </>
  );
};

