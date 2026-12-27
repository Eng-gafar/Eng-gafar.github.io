import '../src/index.css';

// oxlint-disable-next-line react/only-export-components
export const metadata = {
  title: 'جعفر إدريس | مهندس واجهات أمامية ومصمم تجارب رقمية',
  description:
    'البورتفوليو الرسمي لجعفر إدريس — هندسة واجهات أمامية، تصميم تجارب المستخدم، ومنتجات رقمية سريعة ومدروسة.',
  metadataBase: new URL('https://eng-gafar.github.io'),
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'جعفر إدريس | مهندس واجهات أمامية ومصمم تجارب رقمية',
    description: 'هندسة واجهات أمامية وتجارب رقمية بأداء وهوية بصرية مميزة.',
    url: 'https://eng-gafar.github.io',
    siteName: 'جعفر إدريس — Portfolio',
    locale: 'ar_SY',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'جعفر إدريس | Portfolio',
    description: 'هندسة واجهات أمامية وتجارب رقمية بأداء وهوية بصرية مميزة.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#050505" />
      </head>
      <body>{children}</body>
    </html>
  );
}
