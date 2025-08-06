import Navbar from "@/components/navbar";
import "./globals.css";
import Footer from "@/components/footer";
export const metadata = {
  title: "Gbolahan's Portfolio",
  description: "A showcase of my work and skills",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="max-w-screen w-screen min-h-screen bg-primary text-secondary overflow-x-clip font-family-satoshi">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
