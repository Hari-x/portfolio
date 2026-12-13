import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import { ViewTransitions } from 'next-view-transitions';
import './globals.css';
import Navbar from '@/components/Navbar';
import Contact from '@/components/Contact';
import LoadingScreen from '@/components/LoadingScreen';
import VoxelGridHeader from '@/components/VoxelGridHeader';
import VoxelStackerModal from '@/components/VoxelStackerModal';
import StudioCursor from '@/components/StudioCursor';
import SmoothScroll from '@/components/SmoothScroll';
import { MotionRoot } from '@/components/MotionPrimitives';
import { SoundProvider } from '@/components/SoundContext';
import VoxelToast from '@/components/ui/VoxelToast';

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://harikrishnan.com'),
  title: 'Harikrishnan S — UI/UX Designer',
  description:
    "UI/UX designer with 2.5+ years of experience crafting clean, intuitive websites, mobile apps, and enterprise dashboards.",
  keywords: [
    'UI/UX Designer',
    'Product Designer',
    'Design Systems',
    'User Experience',
    'Interaction Design',
    'Harikrishnan S Portfolio',
    'Trivandrum',
    'Zybo',
  ],
  authors: [{ name: 'Harikrishnan S' }],
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'Harikrishnan S — UI/UX Designer',
    description:
      'UI/UX designer with 2.5+ years of experience crafting clean, intuitive websites, mobile apps, and enterprise dashboards.',
    url: 'https://harikrishnan.com',
    siteName: 'Harikrishnan S — Portfolio',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Harikrishnan S — UI/UX Designer Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harikrishnan S — UI/UX Designer',
    description:
      'UI/UX designer with 2.5+ years of experience crafting clean, intuitive websites, mobile apps, and enterprise dashboards.',
    images: ['/opengraph-image.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFFFF'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={geist.variable}
        data-scroll-behavior="smooth"
        suppressHydrationWarning
      >
        <body className={geist.className}>
          <MotionRoot>
            <SoundProvider>
            <LoadingScreen />
            {/* Full-screen fixed studio canvas */}
            <div
              className="fixed inset-0 -z-10 pointer-events-none"
              style={{ backgroundColor: 'var(--bg-canvas, #FFFFFF)' }}
              aria-hidden="true"
            />

            {/* Cursor-Reactive Top Voxel Grid & Architectural Controls */}
            <VoxelGridHeader />

            {/* Hidden Load-Bearing Voxel Easter Egg (Shatter Overlay & Isometric Voxel Stacker Modal) */}
            <VoxelStackerModal />

            {/* Smart Mailto & Clipboard Tactile Voxel Toast */}
            <VoxelToast />

            {/* Custom Animate UI Figma-style Designer Cursor */}
            <StudioCursor />
            <SmoothScroll />

            <Navbar />
            <main
              id="main-content"
              style={{
                flex: 1,
                position: 'relative',
                viewTransitionName: 'page-content',
              }}
            >
              {children}
            </main>
            <Contact />
            </SoundProvider>
          </MotionRoot>
        </body>
      </html>
    </ViewTransitions>
  );
}
