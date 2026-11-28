import "./globals.css";
import { Schibsted_Grotesk } from "next/font/google";
const font = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font" });
export const metadata = {
  title: "ARCO",
  description: "Automatización de registros y control oportunos",
  icons: { icon: "/arco-logo.png" },
};
export default function RootLayout({ children }) {
  return <html lang="es"><body className={font.variable}>{children}</body></html>;
}
