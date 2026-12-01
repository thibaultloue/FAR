import { asset } from "../asset.js";
import "./toinelagOralb.css";

const PHOTOS = {
  hero: "/toinelag-bouygues-kids-watch/portrait-toinelag.png",
  game: "/toinelag-bouygues-kids-watch/still-escalier.jpg",
  city: "/toinelag-bouygues-kids-watch/still-publique.jpg",
  avatar: "/toinelag-avatar.png",
};

function Icon({ children }) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden>
      {children}
    </svg>
  );
}

function Brush() {
  return (
    <svg className="ob-brush" viewBox="0 0 120 250" aria-hidden>
      <ellipse cx="60" cy="36" rx="30" ry="24" fill="#fff" />
      <ellipse cx="60" cy="34" rx="22" ry="16" fill="#F3A9C6" />
      <circle cx="48" cy="30" r="3.2" fill="#fff" />
      <circle cx="58" cy="26" r="3.2" fill="#fff" />
      <circle cx="68" cy="30" r="3.2" fill="#fff" />
      <circle cx="53" cy="38" r="3" fill="#fff" />
      <circle cx="64" cy="38" r="3" fill="#fff" />
      <path d="M46 54h28v22c0 10-6 16-14 16s-14-6-14-16V54z" fill="#F7C5D8" />
      <path
        d="M44 92c-8 22-10 48-7 78 2 24 7 52 9 62 7 8 21 8 28 0 2-10 7-38 9-62 3-30 1-56-7-78-5-8-14-12-16-12s-11 4-16 12z"
        fill="#F4B3CE"
      />
      <path d="M52 108c2 28 4 58 5 86 4 4 12 4 16 0 1-28 3-58 5-86-4-4-18-6-26 0z" fill="#E989B4" opacity="0.45" />
      <circle cx="60" cy="156" r="16" fill="#fff" />
      <circle cx="60" cy="156" r="7" fill="#F7C5D8" />
      <rect x="34" y="232" width="52" height="8" rx="4" fill="#FFE14A" />
    </svg>
  );
}

export function ToinelagOralbBoard() {
  return (
    <div data-deck="toinelag-oralb">
      <section className="ob-slide" data-slide-id="board">
        <header className="ob-top">
          <img src={asset(PHOTOS.avatar)} alt="Toinelag" />
          <div className="ob-brand">
            <p className="ob-lockup">
              <span>Toinelag</span>
              <span className="ob-x">×</span>
              <span className="ob-oral">Oral-B</span>
            </p>
            <p className="ob-pill">Intégration au sein d’une vidéo dédiée</p>
          </div>
          <p className="ob-sub">
            Lancement de la nouvelle édition limitée Oral-B iO Kids inspirée de Disney Angel
          </p>
        </header>

        <div className="ob-main">
          <div className="ob-collage">
            <figure className="is-hero">
              <img src={asset(PHOTOS.hero)} alt="Toinelag, en ville" style={{ objectPosition: "62% 18%" }} />
            </figure>
            <figure>
              <img src={asset(PHOTOS.game)} alt="Toinelag dans une pièce cachée" style={{ objectPosition: "center 42%" }} />
              <span>Le jeu</span>
            </figure>
            <figure>
              <img src={asset(PHOTOS.city)} alt="Toinelag dans la rue" style={{ objectPosition: "center 40%" }} />
              <span>La vraie vie</span>
            </figure>
            <div className="ob-thumb">
              <p>Je reproduis</p>
              <strong>GTA</strong>
              <em>dans la vraie vie !</em>
            </div>
          </div>

          <div className="ob-copy">
            <article>
              <h2>
                <span className="ob-ico is-blue">
                  <Icon>
                    <path fill="currentColor" d="M6 9h12a3 3 0 0 1 3 3v1.2a3 3 0 0 1-2.2 2.9L17 18.4a1.4 1.4 0 0 1-2.3.2L13.2 16h-2.4L9.3 18.6a1.4 1.4 0 0 1-2.3-.2L5.2 16.1A3 3 0 0 1 3 13.2V12a3 3 0 0 1 3-3zm-1 3.2c0 .4.4.8 1 .8h1.2V11H6c-.6 0-1 .4-1 1.2zM8.2 11v2H11v-2H8.2zm5.6 1.4a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm2.6 2.2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
                  </Icon>
                </span>
                Concept
              </h2>
              <p>
                Depuis Miami, Toinelag transpose l’univers de GTA dans la vraie vie, de façon fun, spectaculaire et 100% kids friendly.
                Un complice joue sur console pendant que Toinelag doit reproduire dans le monde réel les actions de son personnage, en relevant une série de défis inspirés du jeu. L’idée repose sur le décalage entre le virtuel et la réalité, avec des situations iconiques revisitées dans une version familiale, drôle et sans violence.
              </p>
            </article>
            <article>
              <h2>
                <span className="ob-ico is-yellow">
                  <Icon>
                    <path fill="currentColor" d="M8.2 3.2h7.6c1.3 1.8 1.8 3.8 1.8 6 0 2-.4 3.8-.9 5.6-.4 1.3-1.1 3-2.1 3-1 0-1.2-1.3-1.6-2.8-.3-1-.6-1.6-.9-1.6s-.6.6-.9 1.6c-.4 1.5-.6 2.8-1.6 2.8-1 0-1.7-1.7-2.1-3-.5-1.8-.9-3.6-.9-5.6 0-2.2.5-4.2 1.6-6z" />
                  </Icon>
                </span>
                Intégration
              </h2>
              <p>
                L’intégration Oral-B s’inscrit naturellement dans l’univers de la vidéo via un moment dédié, léger et contextuel. La brosse Oral-B iO Kids édition limitée inspirée de Disney Angel peut être introduite comme un objet du quotidien de la mission, dans un passage simple, visuel et positif. L’enjeu est de créer une prise de parole fluide, mémorable et cohérente avec l’énergie de la vidéo, tout en valorisant un produit pensé pour les enfants.
              </p>
            </article>
          </div>

          <aside className="ob-product">
            <Brush />
            <div>
              <p className="ob-sku">Oral-B</p>
              <p className="ob-name">iO Kids</p>
              <p className="ob-ed">Édition limitée<br />Disney Angel</p>
            </div>
          </aside>
        </div>

        <div className="ob-bottom">
          <article>
            <h2>
              <span className="ob-ico is-blue">
                <Icon>
                  <path fill="currentColor" d="M12 2.5 4.5 5.6v5.8c0 3.9 2.9 6.7 7.5 8.1 4.6-1.4 7.5-4.2 7.5-8.1V5.6L12 2.5zm-1.1 11.2-2.3-2.3 1.2-1.2 1.1 1.1 2.8-2.8 1.2 1.2-4 4z" />
                </Icon>
              </span>
              Brand safety
            </h2>
            <p>
              La vidéo sera conçue dans une logique familiale et parfaitement brand safe. Aucune violence, aucune mise en danger, aucun comportement sensible : uniquement des défis fun, de l’exploration, du divertissement et des situations encadrées. L’univers GTA est ici traité comme un ressort de jeu et de décalage, dans une exécution accessible, positive et adaptée à une audience kids / family.
            </p>
          </article>
          <article className="ob-budget">
            <h2>
              <span className="ob-ico is-yellow">
                <Icon>
                  <path fill="currentColor" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm.2 3.2c1.6 0 2.6.8 2.6 1.9h-1.7c0-.3-.3-.6-.9-.6-.6 0-1 .3-1 0.8 0 .4.3.7 1.3.9l.8.2c1.4.3 2.2 1 2.2 2.2 0 1.3-1.1 2.2-2.6 2.4v1.2h-1.4v-1.2c-1.6-.2-2.7-1-2.7-2.2h1.7c0 .4.4.8 1.1.8.6 0 1-.3 1-.8s-.4-.7-1.4-.9l-.7-.2c-1.3-.3-2.1-1-2.1-2.1 0-1.2 1-2.1 2.5-2.3V6.2h1.3v1.2z" />
                </Icon>
              </span>
              Budget
            </h2>
            <p className="ob-sum">60K€</p>
            <p className="ob-for">vidéo dédiée</p>
          </article>
          <article>
            <h2>
              <span className="ob-ico is-yellow">
                <Icon>
                  <path fill="currentColor" d="M7 3h2v2h6V3h2v2h2.2A1.8 1.8 0 0 1 21 6.8V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.8A1.8 1.8 0 0 1 4.8 5H7V3zm12 8H5v8h14v-8zM7.5 13h3v3h-3v-3z" />
                </Icon>
              </span>
              Timing
            </h2>
            <ul>
              <li>Tournage : entre le 22 novembre et le 4 décembre</li>
              <li>Sous réserve du retour et de la validation du projet</li>
            </ul>
          </article>
        </div>

        <footer className="ob-foot">
          <span>Format : vidéo dédiée YouTube</span>
          <i />
          <span>Territoire : divertissement, gaming, family entertainment</span>
        </footer>
      </section>
    </div>
  );
}
