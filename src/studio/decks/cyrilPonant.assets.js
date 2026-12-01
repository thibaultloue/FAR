/**
 * CYRILmp4 × PONANT.
 * Textes repris du deck historique, sans réécriture.
 * Photo : Le Lyrial au large de l'île Anvers, Antarctique.
 * Auteur Virtual-Pano, Wikimedia Commons, CC BY-SA 4.0.
 * File:Cruise ship Le Lyrial off Anvers Island, Antarctica V-P.jpg
 */
const BASE = "/cyril-ponant";

export const ASSETS = {
  logoPonant: {
    src: `${BASE}/logo-ponant.png`,
    alt: "PONANT",
    height: 32,
    keepOnDark: true,
  },
  logoPonantWhite: {
    src: `${BASE}/logo-ponant.png`,
    alt: "PONANT",
    height: 36,
    keepColor: true,
  },
  portrait: {
    src: "/garmin-cyril-photo.png",
    alt: "CYRILmp4",
    focus: "center 20%",
  },
  ship: {
    src: `${BASE}/le-lyrial-antarctique.jpg`,
    alt: "Le Lyrial, navire PONANT, au large de l'île Anvers en Antarctique",
    focus: "62% 58%",
  },
};

export const CONTACT = {
  org: "FAR",
  name: "Thibault Loué",
  detail: "thibault.loue@far-agence.com",
  href: "mailto:thibault.loue@far-agence.com",
};
