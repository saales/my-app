import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Menu from "../components/Menu";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Portfolio personale",
  description:
    "Il mio portfolio personale: presentazione, competenze e obiettivi professionali.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className="page">
          <Header title="Benvenuto nel mio primo progetto React" />
          <Menu />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
