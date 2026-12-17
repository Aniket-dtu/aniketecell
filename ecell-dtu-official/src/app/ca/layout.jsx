import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'E-Cell DTU',
  description: 'Entrepreneurship Cell, DTU is an initiative to empower the youth of the nation to spur the hidden entrepreneur in them.',
};

export default function CALayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28">{children}</main>
    </div>
  );
}
