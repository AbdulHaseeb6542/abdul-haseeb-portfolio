import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Haseeb | Microsoft Solution Architect",
  description: "Microsoft Solution Architect specialising in Dynamics 365, Power Platform, Azure AI and enterprise integrations.",
  keywords: ["Microsoft Solution Architect", "Dynamics 365", "Power Platform", "Azure AI", "Dataverse", "Copilot"],
  openGraph: {
    title: "Abdul Haseeb | Microsoft Solution Architect",
    description: "Building connected business solutions with Dynamics 365, Power Platform and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
