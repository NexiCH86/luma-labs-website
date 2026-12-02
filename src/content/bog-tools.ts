/*
 * Werkzeuge von Bogenschütz (BOG, Abicht Gruppe), gezeigt unter /bog und als Abschnitt auf der Startseite.
 * Reihenfolge = Reihenfolge der Karten.
 */

export type Fachbereich = "Lüftung" | "Heizung" | "Kälte" | "Sanitär" | "Energie" | "Koordination";

export type BogTool = {
  slug: string;
  name: string;
  version: string;
  fachbereich: Fachbereich;
  /** offen = ohne Konto im Browser, login = nur mit Benutzerkonto */
  zugang: "offen" | "login";
  icon: "boxes" | "zap" | "wind" | "chart" | "activity" | "droplets" | "heater" | "snowflake";
  kurz: string;
  wofuer: string;
  funktionen: string[];
  grundlage: string;
  start: string;
  details?: string;
  extra?: string;
};

export const bogTools: BogTool[] = [
  {
    slug: "fusion",
    name: "BOG Fusion",
    version: "Pilotbetrieb",
    fachbereich: "Koordination",
    zugang: "login",
    icon: "boxes",
    kurz: "BIM-Koordination im Browser",
    wofuer:
      "Modelle aller Fachplaner an einem Ort ansehen, Konflikte als Issues erfassen und bis zur Erledigung verfolgen – ohne Lizenz pro Arbeitsplatz.",
    funktionen: [
      "IFC-Modelle und Pläne im Browser laden und überlagern",
      "Issues mit Ansicht, Zuständigkeit, Status und Kommentaren",
      "Messen mit Fangpunkten, Schnitte und Achsbezug",
      "Revit-Add-in: Issues direkt im Revit-Modell öffnen",
    ],
    grundlage: "IFC (openBIM), Revit 2027",
    start: "https://bog-fusion.vercel.app",
  },
  {
    slug: "energy",
    name: "BOG Energy Studio",
    version: "Beta V0.2",
    fachbereich: "Energie",
    zugang: "offen",
    icon: "zap",
    kurz: "Energiebilanz, PV und Speicher",
    wofuer:
      "Stündliche Energiebilanz eines Gebäudes mit Wärmepumpe, PV, Batterie und E-Mobilität – Eigenverbrauch und Autarkie werden berechnet, nicht geschätzt.",
    funktionen: [
      "Stundenbilanz über 8760 Stunden",
      "PV mit PVGIS-Meteojahr für jeden Standort",
      "Batterie, E-Mobilität und ZEV · vZEV · LEG",
      "Variantenvergleich: Kosten, CO₂ und Leistungsspitzen",
    ],
    grundlage: "PVGIS, SIA 380/1",
    start: "/energy-studio/index.html",
    details: "/energy",
  },
  {
    slug: "kanalnetz",
    name: "BOG Kanalnetz",
    version: "Beta V0.1",
    fachbereich: "Lüftung",
    zugang: "offen",
    icon: "wind",
    kurz: "Kanalnetz und Schalldämpfer",
    wofuer:
      "Lüftungsnetz dimensionieren, Druckverlust des ungünstigsten Strangs bestimmen und Schalldämpfer gleich mit auslegen.",
    funktionen: [
      "Netz als Baum, Volumenströme automatisch summiert",
      "Dimensionierung nach v_max und R_max",
      "Druckverlust, Drosselbedarf, Ventilatordruck und SFP",
      "Akustik in Oktaven mit integrierter Schalldämpfer-Auslegung",
    ],
    grundlage: "Colebrook-White, ζ-Werte, VDI 2081",
    start: "/kanalnetz-rechner/index.html",
    details: "/kanalnetz",
  },
  {
    slug: "hx",
    name: "BOG H-X",
    version: "Web V0.20",
    fachbereich: "Lüftung",
    zugang: "offen",
    icon: "chart",
    kurz: "h-x-Diagramm nach Mollier",
    wofuer:
      "Luftzustände und Prozesse der Lüftungsanlage im h-x-Diagramm planen – vom Aussen- zum Zuluftzustand, mit Leistungen und Bericht.",
    funktionen: [
      "Heizen, Kühlen, Befeuchten, Mischen und Wärmerückgewinnung",
      "Ziel-Assistent schlägt die Prozesskette vor",
      "Leistungen direkt im Diagramm",
      "Export als PDF, Excel, Word, PNG, SVG und DXF",
    ],
    grundlage: "Mollier-Diagramm, Druck nach Höhe",
    start: "/hx-diagramm/index.html",
    details: "/hx",
    extra: "Auch als App für iPad und Windows",
  },
  {
    slug: "co2",
    name: "BOG CO₂-Verlauf",
    version: "Beta V0.1",
    fachbereich: "Lüftung",
    zugang: "offen",
    icon: "activity",
    kurz: "Reicht der Luftwechsel?",
    wofuer:
      "CO₂-Konzentration eines Raums über den Tag simulieren und der Bauherrschaft zeigen, ob die geplante Luftmenge reicht.",
    funktionen: [
      "Simulation über 24 Stunden in 5-Minuten-Schritten",
      "Vorlagen für Schulzimmer, Sitzungszimmer und Büro",
      "Nötige Aussenluftmenge für 1000 ppm",
      "Kennwerte und Raumluftklasse, Ausdruck als PDF",
    ],
    grundlage: "SIA 382/1, EN 13779",
    start: "/co2-verlauf/index.html",
    details: "/co2",
  },
  {
    slug: "sanitaer",
    name: "BOG Sanitär",
    version: "Beta V0.1",
    fachbereich: "Sanitär",
    zugang: "offen",
    icon: "droplets",
    kurz: "Trinkwasser, Abwasser, Dach",
    wofuer:
      "Leitungen dimensionieren – von der Verteilbatterie über die Entwässerung bis zu den Dachabläufen.",
    funktionen: [
      "Trinkwasser mit Spitzendurchfluss und Rohrweite",
      "Fliessdruck an jeder Entnahmestelle",
      "Warmwasser-Ausstosszeit",
      "Entwässerung und Dachentwässerung mit Notüberlauf",
    ],
    grundlage: "SVGW W3, EN 12056",
    start: "/sanitaer-rechner/index.html",
    details: "/sanitaer",
  },
  {
    slug: "fbh",
    name: "BOG FBH",
    version: "Beta V0.1",
    fachbereich: "Heizung",
    zugang: "offen",
    icon: "heater",
    kurz: "Fussbodenheizung auslegen",
    wofuer:
      "Fussbodenheizung vom Raum bis zum Verteiler auslegen: Vorlauftemperatur, Verlegeabstand, Heizkreise und hydraulischer Abgleich.",
    funktionen: [
      "Vorlauf aus dem Auslegungsraum",
      "Verlegeabstand je Raum mit Kennlinie",
      "Heizkreise, Kreislängen und Verteiler",
      "Einstellwerte für den hydraulischen Abgleich",
    ],
    grundlage: "EN 1264",
    start: "/fbh-rechner/index.html",
    details: "/fbh",
  },
  {
    slug: "kuehllast",
    name: "BOG Kühllast",
    version: "Beta V0.1.1",
    fachbereich: "Kälte",
    zugang: "offen",
    icon: "snowflake",
    kurz: "Kühllast und Systemwahl",
    wofuer:
      "Kühllast pro Raum aus Personen, Geräten, Beleuchtung und Sonne – und ob Luft allein reicht oder Kühldecke bzw. Umluftkühler nötig sind.",
    funktionen: [
      "Innere Lasten mit Vorlagen je Nutzung",
      "Sonne nach Fassade mit Sonnenschutz",
      "Tagesverlauf mit Spitzenstunde",
      "Systemwahl Luft, Kühldecke oder Umluftkühler",
    ],
    grundlage: "SIA 382/2",
    start: "/kuehllast-rechner/index.html",
    details: "/kuehllast",
  },
];
