import type { Metadata } from "next";
import { Montserrat } from 'next/font/google';
import "./globals.css";
import '@fontsource/roboto/300.css';
import ClientLayout from "./ui/root-layout";
import {
  Container,
  Box,
  Typography,
  Link,
} from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
});


export const metadata: Metadata = {
  title: "Cuidarte",
   description: "Cuidarte te atiende los 365 días del año.",
  keywords: ["acompañantes hospitalarios", "cuidarte", "hospital", "Montevideo", "atención personalizada","- Cuidado de adultos mayores","Acompañantes para internación","Servicio de acompañantes hospitalarios","Servicio de acompañantes"],
  authors: [{ name: "Cuidarte" }],
  openGraph: {
    title: "Cuidarte",
    description: "Cuidarte te atiende los 365 días del año.",
    url: "https://cuidarte.com.uy",
    siteName: "Cuidarte",
    images: [
      {
        url: "/icon1.png",
        width: 1200,
        height: 630,
        alt: "Cuidarte acompañantes hospitalarios"
      }
    ],
    locale: "es_UY",
    type: "website",
  },
  twitter: {
    title: "Cuidarte - Acompañantes hospitalarios",
    description: "Atención humana y profesional en hospitales.",
    images: ["/icon1.png"],
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      </head>
      <body className={`${montserrat.className} antialiased`}>
        <ClientLayout>{children}</ClientLayout>
        <Box component="footer" bgcolor="grey.100" py={{ xs: 4, sm: 6 }}>
          <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              © Cuidarte 2024.
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              098500411 – comercialcuidarte2@gmail.com
            </Typography>
            <Box sx={{ display: 'inline-flex', gap: 4, mt: 1 }}>
              <Link href="https://www.instagram.com/cuidarte.sh/" target="_blank" rel="noopener">
                <Box
                  component="span"
                  sx={{
                    color: 'text.secondary',
                    transition: 'color 0.3s, transform 0.3s',
                    '&:hover': {
                      color: 'primary.main',
                      transform: 'rotate(20deg) scale(1.2)'
                    },
                    display: 'inline-flex'
                  }}
                >
                  <InstagramIcon fontSize="large" />
                </Box>
              </Link>
              <Link href="https://www.facebook.com/..." target="_blank" rel="noopener">
                <Box
                  component="span"
                  sx={{
                    color: 'text.secondary',
                    transition: 'color 0.3s, transform 0.3s',
                    '&:hover': {
                      color: 'primary.main',
                      transform: 'rotate(-20deg) scale(1.2)'
                    },
                    display: 'inline-flex'
                  }}
                >
                  <FacebookIcon fontSize="large" />
                </Box>
              </Link>
            </Box>
          </Container>
        </Box>
      </body>
    </html>
  );
}
