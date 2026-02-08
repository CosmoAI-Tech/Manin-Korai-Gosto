import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata = {
  title: 'Manin Korai Gosto',
  description: 'Authentic Bangla and Chinese Cuisine in Dhaka',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-stone-800 bg-white min-h-screen selection:bg-amber-200 selection:text-rose-950">
        <Header />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}