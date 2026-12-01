import { createStudioDeck } from "../createStudioDeck.js";

export function buildToinelagOralbDeck() {
  return createStudioDeck({
    id: "toinelag-oralb",
    title: "Toinelag × Oral-B",
    exportName: "Toinelag_x_Oral-B_iO_Kids",
    theme: "ivory",
    themeOverrides: { accent: "#1E74E8" },
    readerChrome: "auto",
    slides: [
      {
        id: "board",
        layout: "toinelagOralbBoard",
        title: "Toinelag × Oral-B",
      },
    ],
  });
}

export const toinelagOralbDeck = buildToinelagOralbDeck();
