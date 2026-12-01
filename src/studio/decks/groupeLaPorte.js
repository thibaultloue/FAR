import { createStudioDeck } from "../createStudioDeck.js";

/** Compteurs publics au 27 octobre 2026. Moyennes : 10 dernières vidéos longues, affichage YouTube arrondi. */
export const GROUPE_STATS = {
  asOf: "27 octobre 2026",
  mp4: {
    youtube: "5,24M",
    youtubeAvg: "1,6M",
    instagram: "1,4M",
  },
  studio: {
    youtube: "1,14M",
    youtubeAvg: "870k",
  },
};

const SLIDES = [
  ["cover", "laPorteCover", "Groupe La Porte"],
  ["groupe", "laPorteGroup", "Le groupe"],
  ["cyrilmp4", "laPorteCyril", "CYRILmp4"],
  ["cyrilmp4-audience", "laPorteCyrilAudience", "Audience CYRILmp4"],
  ["cyrilstudio", "laPorteStudio", "CYRILstudio"],
  ["cyrilstudio-audience", "laPorteStudioAudience", "Audience CYRILstudio"],
  ["cyrilaporte", "laPorteBusiness", "CYRILaporte"],
];

export function buildGroupeLaPorteDeck() {
  return createStudioDeck({
    id: "groupe-la-porte",
    title: "Groupe La Porte",
    exportName: "Groupe_La_Porte_CYRILmp4_CYRILstudio_CYRILaporte",
    theme: "ivory",
    themeOverrides: { accent: "#E6A100" },
    readerChrome: "auto",
    slides: SLIDES.map(([id, layout, title]) => ({ id, layout, title })),
  });
}

export const groupeLaPorteDeck = buildGroupeLaPorteDeck();
