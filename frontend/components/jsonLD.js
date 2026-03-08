const jsonLD = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": ["LocalBusiness", "Electrician"],
            "@id": `${process.env.NEXT_PUBLIC_REAL_URL}/#electrician`,
            "name": "QC Electrical",
            "description": "QC Electrical is a trusted electrician in San Jose providing residential, commercial, and industrial electrical services including troubleshooting, panel upgrades, lighting installation, and EV charger installation.",
            "url": `${process.env.NEXT_PUBLIC_REAL_URL}`,
            "image": `${process.env.NEXT_PUBLIC_REAL_URL}/Carousel/2.png`,
            "telephone": "+1-408-874-5885",
            "sameAs": [],
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "San Jose",
                "addressRegion": "CA",
                "addressCountry": "US"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": 37.3382,
                "longitude": -121.8863
            },
            "priceRange": "$$",
            "areaServed": [
                {
                    "@type": "City",
                    "name": "San Jose"
                },
                {
                    "@type": "City",
                    "name": "Santa Clara"
                },
                {
                    "@type": "City",
                    "name": "Sunnyvale"
                },
                {
                    "@type": "City",
                    "name": "Milpitas"
                },
                {
                    "@type": "City",
                    "name": "Campbell"
                },
                {
                    "@type": "City",
                    "name": "Cupertino"
                }
            ],
            "hasOfferCatalog": [
                { "@type": "Service", "name": "Residential Electrical Services" },
                { "@type": "Service", "name": "Commercial Electrical Services" },
                { "@type": "Service", "name": "Industrial Electrical Solutions" },
                { "@type": "Service", "name": "EV Charger Installation" },
                { "@type": "Service", "name": "Electrical Panel Upgrades" },
                { "@type": "Service", "name": "Lighting Installation & LED Upgrades" },
                { "@type": "Service", "name": "Electrical Repairs & Troubleshooting" },
                { "@type": "Service", "name": "Electrical Maintenance & Service Calls" }
            ]
        },
        {
            "@type": "FAQPage",
            "@id": `${process.env.NEXT_PUBLIC_REAL_URL}/#faq`,
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "Do you provide electrical services in San Jose?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. QC Electrical provides residential, commercial, and industrial electrical services throughout San Jose and surrounding South Bay communities."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Are you a licensed electrician in California?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. QC Electrical performs all work according to California electrical code standards to ensure safe and reliable electrical systems."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Do you install EV chargers in San Jose?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. QC Electrical installs Level 2 EV chargers and Tesla Wall Connectors for homes and businesses in San Jose."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Do you handle small electrical jobs?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. We handle small electrical service calls including outlet replacement, switch repair, and minor electrical troubleshooting."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Do you provide commercial electrical services?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes. QC Electrical supports commercial buildings and industrial facilities in San Jose with panel work, lighting systems, and electrical maintenance."
                    }
                }
            ]
        }
    ]
};

export default jsonLD;