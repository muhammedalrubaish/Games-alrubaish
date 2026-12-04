import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "لعبة الجاسوس | ألعاب الربيش",
  description: "النسخة العربية من لعبة سباي فول (Spyfall) بأماكن وأدوار عربية ممتعة",
};

export default function SpyfallLayout({ children }: { children: React.ReactNode }) {
  return children;
}
