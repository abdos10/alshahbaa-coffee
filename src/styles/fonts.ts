import { Tajawal, Reem_Kufi } from "next/font/google";

export const arabicFont = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-arabic",
  display: "swap",
});

export const displayFont = Reem_Kufi({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
