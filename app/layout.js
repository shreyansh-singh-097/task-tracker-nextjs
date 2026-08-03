import './globals.css';

export const metadata = {
  title: 'Simple To-Do List',
  description: 'A clean and simple space to keep track of my daily tasks.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
