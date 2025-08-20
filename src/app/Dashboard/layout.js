import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "../components/Sidebar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className=" fixed top-0 left-0 h-screen">
<Sidebar />
        </div>
        <div className="pl-64">
 {children}
        </div>
       
      </body>
    </html>
  );
}
