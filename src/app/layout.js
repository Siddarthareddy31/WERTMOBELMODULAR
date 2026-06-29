import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "WertMöbel | Premium Modular Kitchens, Wardrobes & Interiors",
  description: "Crafting premium modular spaces. High-end modular kitchens, custom wardrobes, office systems, and luxury interior solutions with German engineering.",
  keywords: "modular kitchen, modular furniture, luxury wardrobe, office design, interior solutions, WertMobel, bespoke furniture",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-white text-[#171717] font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
