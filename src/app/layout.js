import './globals.css';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// SEO Metadata as requested in the task
export const metadata = {
  title: 'Discover Our Products | Appscrip Task',
  description: 'A product listing page built with Next.js for the Appscrip recruitment task. Explore a wide range of our curated products.',
  // Add more schema/metadata here if needed
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
