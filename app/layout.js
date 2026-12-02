import Nav from '@/components/Nav';
import './globals.css';

export const metadata = {
  title: 'NextJS Homework',
  description: 'Counter, GitHub link, and store pages built with Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
