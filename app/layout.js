import "../styles/globals.css";
import { AppProvider } from "@/app/contexts/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata = {
  title: "Home | Project Management App AT3",
  description:
    "A modern project management application built with Next.js and Bootstrap",
  openGraph: {
    title: "My Next.js App",
    description: "A modern web application built with Next.js",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "App Logo",
      },
    ],
    siteName: "My Next.js App",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-au">
      <body>
        {/* Header */}
        <header className="d-flex align-items-center px-4 sticky-top">
          <p className="m-0 fs-3">Project Management App</p>
        </header>

        {/* Bootstrap Layout */}
        <div className="container-fluid">
          <div className="row">
            {/* Navbar */}
            <Navbar />

            {/* Main */}
            <main className="col-md-9 col-lg-10">
              {/* page.js */}
              <div className="main-children">
                <AppProvider>{children}</AppProvider>
              </div>

              {/* Footer */}
              <Footer />
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
