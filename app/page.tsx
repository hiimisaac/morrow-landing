import { MorrowLanding } from '@/components/morrow-landing';

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        href="/fonts/Anton-Regular.ttf"
        as="font"
        type="font/ttf"
        crossOrigin="anonymous"
      />
      <MorrowLanding />
    </>
  );
}
