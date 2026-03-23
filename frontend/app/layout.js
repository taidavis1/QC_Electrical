import { Sora, Montserrat, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/redux/StoreProvider";
import { Navbar } from "@/components/Navbar";
import Footer from "@/components/Footer";
import jsonLD from "@/components/jsonLD";

import { GoogleAnalytics } from '@next/third-parties/google';

const headerFont = Sora({
	subsets: ["latin"],
	weight: ["700", "800"],
	variable: "--font-header",
});

const navFont = Montserrat({
	subsets: ["latin"],
	weight: ["600"],
	variable: "--font-nav",
});

const contentFont = Inter({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-content",
});


export const metadata = {
	title: "QC Electrical | San Jose Electrician & Electrical Services",
	description: "QC Electrical provides residential, commercial, and industrial electrical services in San Jose including troubleshooting, panel upgrades, lighting installation, and EV charger wiring.",
	keywords: [
		"San Jose electrician",
		"electrician San Jose CA",
		"electrical contractor San Jose",
		"licensed electrician San Jose",
		"residential electrician San Jose",
		"commercial electrician San Jose",
		"industrial electrician San Jose",
		"electrical services San Jose",
		"electrician near me San Jose",
		"electrical troubleshooting San Jose",
		"electrical repair San Jose",
		"panel upgrade San Jose",
		"breaker panel replacement San Jose",
		"lighting installation San Jose",
		"LED lighting installation San Jose",
		"EV charger installation San Jose",
		"Tesla wall charger installation San Jose",
		"electrical maintenance San Jose",
		"commercial electrical services San Jose",
		"electrician South Bay CA",
		"electrician Santa Clara CA",
		"electrician Campbell CA",
		"electrician Milpitas CA",
		"electrician Sunnyvale CA"
	],
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-snippet": -1,
			"max-image-preview": "large",
		}
	},
	alternates: {
		canonical: `${process.env.NEXT_PUBLIC_REAL_URL}`,
		languages: {
			"en-US": `${process.env.NEXT_PUBLIC_REAL_URL}`,
		},
	},
	openGraph: {
		title: "QC Electrical | San Jose Electrician",
		description: "QC Electrical provides residential, commercial, and industrial electrical services in San Jose including troubleshooting, panel upgrades, lighting installation, and EV charger wiring.",
		images: [
			{
				url: `${process.env.NEXT_PUBLIC_REAL_URL}/Carousel/2.png`,
				width: 1200,
				height: 630,
				alt: "QC Electrical - San Jose Electrical Services",
			},
		],
		type: "website",
		siteName: "QC Electrical",
		locale: "en-US",
		url: `${process.env.NEXT_PUBLIC_REAL_URL}`,
	},
	twitter: {
		card: "summary_large_image",
		title: "QC Electrical | San Jose Electrician",
		description: "QC Electrical provides residential, commercial, and industrial electrical services in San Jose including troubleshooting, panel upgrades, lighting installation, and EV charger wiring.",
		images: [
			{
				url: `${process.env.NEXT_PUBLIC_REAL_URL}/Carousel/2.png`,
				alt: "QC Electrical - San Jose Electrical Services",
			},
		],
	},
	icons: {
		icon: "/favicon.ico",
		aooke: "/apple-icon.png",
	}
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="scroll-smooth">
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(jsonLD),
					}}
				/>
			</head>
			<body
				className={`${headerFont.variable} ${navFont.variable} ${contentFont.variable}`}
			>
				<StoreProvider>
					<main className=" font-content overflow-hidden">
						<Navbar />
						{children}
						<Footer />
					</main>
				</StoreProvider>
			</body>
			<GoogleAnalytics gaId="G-SM8FB09XZ5" />
		</html>
	);
};
