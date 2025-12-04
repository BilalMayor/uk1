import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UKL Frontend - SMK Telkom Malang",
  description: "Uji Kenaikan Level XI RPL 5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Sidebar />
        <main className="md:ml-64 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="p-6 md:p-10">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}