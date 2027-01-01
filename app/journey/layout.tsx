import type { Metadata } from "next";
import PageGuide from "@/components/page-guide";

export const metadata: Metadata = {
  title: "Design Your Kenya Journey",
  description: "Tell Rose Safaris Africa your dates, interests and travel style and start designing a private Kenya journey around you.",
  alternates: { canonical: "/journey" },
};

export default function JourneyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}<PageGuide id="journey" /></>;
}
