const SITE_URL = "https://egepetmezarligi.com"

// Tüm sayfalarda yayınlanır; bölge sayfalarındaki Service kayıtları bu işletmeye @id ile bağlanır.
export function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#organization`,
        name: "Ege Pet Hayvan Mezarlığı",
        alternateName: "Ege Pet Evcil Hayvan Kabristanı",
        description:
          "Ege Pet Hayvan Mezarlığı; İzmir Kemalpaşa'daki 2 dönümlük huzurlu anı bahçesinde, 7/24 evden alım, özel cenaze nakil ve saygılı defin hizmeti sunmaktadır.",
        url: SITE_URL,
        logo: `${SITE_URL}/favicon-toplogo.png`,
        image: [`${SITE_URL}/og-image.jpg`, `${SITE_URL}/hero-bg.jpg`],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Dereköy Mah.",
          addressLocality: "Kemalpaşa",
          addressRegion: "İzmir",
          addressCountry: "TR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 38.3423087,
          longitude: 27.4372834,
        },
        hasMap: "https://www.google.com/maps?q=38.3423087,27.4372834",
        telephone: "+90-546-735-3162",
        email: "murat-35-10@hotmail.com",
        priceRange: "₺₺",
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        areaServed: [
          { "@type": "City", name: "İzmir" },
          { "@type": "City", name: "Manisa" },
          { "@type": "City", name: "Aydın" },
          { "@type": "City", name: "Muğla" },
          { "@type": "City", name: "Balıkesir" },
          { "@type": "City", name: "Denizli" },
          { "@type": "City", name: "Uşak" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Evcil Hayvan Defin ve Nakil Hizmetleri",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "7/24 Cenaze Nakil ve Evden Alım",
                description: "İzmir ve çevre illerden özel donanımlı araçla evden veya klinikten nakil",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Ebedi Defin ve Gömü Hizmeti",
                description: "Kemalpaşa Huzur Bahçesi'nde saygılı defin ve anı bahçesi tahsisi",
              },
            },
          ],
        },
        sameAs: ["https://www.instagram.com/egepet_izmir"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ege Pet Hayvan Mezarlığı",
        inLanguage: "tr-TR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
