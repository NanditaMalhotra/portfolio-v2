import type { Metadata } from "next";
import RitaCaseStudy from "@/components/RitaCaseStudy";

export const metadata: Metadata = {
  title: "Rita Mobile — Nandita Malhotra",
  description:
    "Translating a desktop MVP into Rita's native mobile launch product — navigation, a dense calendar, and a component-driven Growth Journey, adapted without losing the logic of the original system.",
};

export default function RitaMobilePage() {
  return <RitaCaseStudy />;
}
