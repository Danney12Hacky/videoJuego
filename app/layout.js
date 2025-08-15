import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ Metadata solo con title y description
export const metadata = {
  title: "NintenGames",
  description: "Plataforma de videojuegos Nintendo",
};

// ✅ Viewport separado (forma correcta en App Router)
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="layout-body" style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  );
}

