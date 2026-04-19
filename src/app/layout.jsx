import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Apple Chemie India — Construction Chemicals Manufacturers',
  description: "Apple Chemie India Pvt. Ltd. is Central India's largest manufacturer and supplier of superior construction chemicals. 200+ products, 6 patents, serving 500+ clients.",
  keywords: 'construction chemicals, waterproofing, admixtures, grouts, sealants, Nagpur, India, Apple Chemie',
  openGraph: {
    title: 'Apple Chemie India — Construction Chemicals Manufacturers',
    description: "Central India's largest manufacturer of superior construction chemicals.",
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
