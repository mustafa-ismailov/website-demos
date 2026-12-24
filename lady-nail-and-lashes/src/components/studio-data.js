/**
 * Lady Nail & Lashes — Studio Configuration & Placeholder Registry
 *
 * Central reference separating verified public facts from editable
 * placeholders awaiting confirmation by the business owner before launch.
 */

export const STUDIO_CONFIG = Object.freeze({
  demoStatus: {
    isDemoConcept: true,
    commissionedByBusiness: false,
    indexingAllowed: false,
    noticeDe:
      "Unabhängiges Website-Konzept zu Präsentationszwecken — nicht die offizielle Website von Lady Nail & Lashes."
  },

  verifiedPublicFacts: {
    name: "Lady Nail & Lashes",
    category: "Nagelstudio & Beauty",
    streetAddress: "Zeughausstraße 4",
    postalCode: "59872",
    city: "Meschede",
    country: "Deutschland",
    fullAddress: "Zeughausstraße 4, 59872 Meschede",
    phoneDisplay: "+49 1520 1876084",
    phoneHref: "tel:+4915201876084",
    whatsappHref: "https://wa.me/4915201876084",
    mapsDirectionsHref:
      "https://www.google.com/maps/search/?api=1&query=Zeughausstra%C3%9Fe+4%2C+59872+Meschede",
    publicRatingSummary: {
      score: "5,0",
      scale: "5",
      approximateReviewCount: 40,
      note: "Öffentlicher Bewertungsstand zum Recherchezeitpunkt"
    }
  },

  pendingOwnerConfirmation: [
    "Offizieller Slogan / Markenclaim & Corporate Identity (Logo, Wunschfarben)",
    "Vollständiges, verbindliches Behandlungsmenü inkl. Techniken & Beschreibungen",
    "Verbindliche Preise und Behandlungsdauern",
    "Aktuelle Öffnungszeiten (Montag bis Sonntag) sowie Urlaubs-/Feiertagsregelungen",
    "Autorisierte Originalfotos aus dem Studio und von eigenen Arbeiten",
    "Angaben zur Inhaberin / zum Team und zur Studio-Geschichte (falls gewünscht)",
    "Offizielle E-Mail-Adresse sowie ggf. Instagram-/Social-Media-Profile",
    "Vollständige Pflichtangaben für Impressum (§ 5 DDG) und Datenschutzerklärung (DSGVO)",
    "Entscheidung über spätere Online-Terminbuchung oder reine Telefon-/WhatsApp-Anfrage"
  ]
});
