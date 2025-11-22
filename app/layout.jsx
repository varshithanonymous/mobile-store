import "./globals.css";

export const metadata = { 
  title: "mobile store",
  description: "Built with AI"
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}