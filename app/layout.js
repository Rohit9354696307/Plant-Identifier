import 'bootstrap/dist/css/bootstrap.min.css';

export const metadata = {
  title: 'Plant Identifier',
  description: 'Discover the name of any plant from a photo',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="d-flex flex-column min-vh-100">
        {children}
      </body>
    </html>
  );
}
