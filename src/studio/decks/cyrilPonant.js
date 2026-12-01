import { createStudioDeck } from "../createStudioDeck.js";
import { ASSETS, CONTACT } from "./cyrilPonant.assets.js";

const SURFACE = {
  bg: "#0A1B33",
  color: "#F4EFE6",
  veil: "linear-gradient(90deg, rgba(10,27,51,.94) 0%, rgba(10,27,51,.72) 38%, rgba(10,27,51,.28) 62%, rgba(10,27,51,.18) 100%)",
};

export function buildCyrilPonantDeck() {
  return createStudioDeck({
    id: "ponant",
    title: "PONANT × CYRILmp4",
    exportName: "PONANT_x_CYRILmp4",
    theme: "ivory",
    themeOverrides: {
      accent: "#C9A24B",
    },
    readerChrome: "auto",
    slides: [
      {
        id: "cover",
        layout: "campaignCover",
        theme: "ink",
        brand: "ponant",
        kicker: "PONANT × CYRILMP4",
        title: "J'ai cherché tous les détails cachés\nd'une croisière de luxe.",
        context: "Un format enquête immersive YouTube où Cyril traque ce qui fait, vraiment, le luxe à bord.",
        contextWrap: true,
        contextSize: 22,
        photo: ASSETS.ship,
        logos: [ASSETS.logoPonantWhite],
        surface: SURFACE,
      },
      {
        id: "creator",
        layout: "creatorScale",
        brand: "ponant",
        kicker: "Le talent",
        title: "CYRILmp4, le créateur de l'immersion longue durée.",
        body: "Sur MP4, Cyril construit des formats « 24h / 100h dans… » : exploration, tension narrative, curiosité et sens du détail. Un regard neuf et crédible pour décrypter l'univers d'exception de PONANT.",
        photo: ASSETS.portrait,
        metrics: [
          { group: "power", value: "5,21M", label: "abonnés YouTube (MP4)" },
          { group: "power", value: "8,5M+", label: "audience cumulée" },
          { group: "audience", value: "15 ans", label: "d'ancienneté créateur" },
          { group: "audience", value: "872K", label: "moyenne de vues" },
        ],
        insight: "Formats signature. « 24H sur le train le plus dangereux du monde », « 100H dans un lac radioactif » : immersion totale et œil d'enquêteur.",
        conclusion: "Territoire. Exploration, voyage, coulisses : Cyril sait rendre désirable un lieu en le racontant de l'intérieur.",
      },
      {
        id: "concept",
        layout: "gameBoard",
        brand: "ponant",
        kicker: "Les détails cachés d'une croisière de luxe",
        rule: "Cyril mène l'enquête à bord d'un navire PONANT : il cherche, observe, teste et démonte le mythe du luxe pour révéler ce qui le justifie vraiment, geste après geste, détail après détail.",
        photo: ASSETS.ship,
        beats: [
          {
            id: "traque",
            n: "01",
            title: "La traque des détails",
            body: "Du quai à la cabine : repérer ce qui se voit et surtout ce qui se cache, ces attentions qu'on ne remarque pas.",
          },
          {
            id: "coulisses",
            n: "02",
            title: "Les coulisses",
            body: "Cuisine, passerelle, équipage : le travail invisible et l'exigence qui se déploient derrière chaque service.",
          },
          {
            id: "preuves",
            n: "03",
            title: "Les preuves du luxe",
            body: "Matières, savoir-faire, sur-mesure, art de vivre : les marqueurs concrets qui font l'exception PONANT.",
          },
          {
            id: "verdict",
            n: "04",
            title: "Le verdict",
            body: "Cyril livre son enquête : le vrai luxe se cache-t-il dans les détails ? Une conclusion sincère et incarnée.",
          },
        ],
      },
      {
        id: "format",
        layout: "videoFormat",
        brand: "ponant",
        kicker: "Format recommandé",
        title: "Un format hero YouTube + découpes sociales",
        hero: {
          label: "Vidéo héro",
          lines: [
            "15-25 minutes.",
            "Embarquement + promesse de l'enquête détails.",
            "Exploration progressive : cabines, ponts, coulisses, équipage.",
            "Clôture sur le verdict et l'art de vivre PONANT.",
          ],
        },
        moments: {
          label: "Moments-clés marque",
          lines: [
            "Le navire et ses espaces comme décor permanent.",
            "Gastronomie, suites, expéditions et services au cœur du récit.",
            "Mention naturelle du savoir-faire et de l'esprit PONANT.",
          ],
        },
        social: {
          label: "Social cuts",
          lines: [
            "Extraits courts (Reels / TikTok / Shorts) :",
            "détails insoupçonnés du luxe",
            "coulisses cuisine & passerelle",
            "top des attentions cachées",
            "la suite, le spa, le pont au lever du jour",
          ],
        },
        options: {
          label: "Options",
          lines: ["Découpes sociales additionnelles selon besoins (formats, durées, plateformes)."],
        },
      },
      {
        id: "integration",
        layout: "deviceArch",
        brand: "ponant",
        kicker: "Intégration marque",
        title: "PONANT tient un vrai rôle, pas un simple placement.",
        objectiveLabel: "Objectif",
        cards: [
          {
            title: "Rôle éditorial",
            body: "La marque cadre l'enquête : le navire, l'itinéraire d'exception, les détails à débusquer.",
          },
          {
            title: "Rôle expérience",
            body: "Gastronomie, suites, expéditions, art de vivre et service deviennent les séquences du film.",
          },
          {
            title: "Rôle conversation",
            body: "La communauté réagit en commentaires et prolonge la discussion.",
          },
        ],
        benefit: "Rendre le luxe PONANT désirable et tangible aux yeux d'une audience plus jeune, en montrant l'exception de l'intérieur.",
      },
      {
        id: "benefits",
        layout: "brandBenefits",
        brand: "ponant",
        kicker: "Bénéfices",
        title: "Pourquoi cette idée est intéressante pour PONANT",
        lead: "Adresser une cible plus jeune : travailler la notoriété et la désirabilité de PONANT auprès d'une audience qui n'imagine pas encore une croisière d'exception.",
        items: [
          "Un concept fort, curieux et immédiatement compréhensible.",
          "Un territoire premium et positif, fidèle à l'image PONANT.",
          "Une mise en valeur du savoir-faire et de l'art de vivre PONANT.",
          "Un pont naturel entre notoriété, désirabilité et considération.",
        ],
      },
      {
        id: "close",
        layout: "closeTimeline",
        brand: "ponant",
        kicker: "Timeline",
        title: "Prochaines étapes",
        steps: [
          { when: "01", bullets: ["Call de cadrage × PONANT"] },
          { when: "02", bullets: ["Repérage navire & itinéraire (TBC)"] },
          { when: "03", bullets: ["Tournage enquête immersive à bord (TBC)"] },
        ],
        org: CONTACT.org,
        contactName: CONTACT.name,
        contactDetail: CONTACT.detail,
        contactHref: CONTACT.href,
      },
    ],
  });
}

export const cyrilPonantDeck = buildCyrilPonantDeck();
