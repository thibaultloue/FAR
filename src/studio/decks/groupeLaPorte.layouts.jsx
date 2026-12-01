import { asset } from "../asset.js";
import { FarMark } from "../primitives.jsx";
import { GROUPE_STATS as S } from "./groupeLaPorte.js";
import "./farRoster.css";

function Slide({ id, children, tone }) {
  return (
    <div data-deck="laporte-cyril" className="far-roster">
      <section className="fr-slide" data-slide-id={id} style={tone}>
        <div className="fr-in">{children}</div>
      </section>
    </div>
  );
}

function Profile({ id, bg, acc, name, photo, photoPos, chips, desc, stats, videos = [], collabs = [], kicker = "Groupe La Porte · 2026" }) {
  return (
    <Slide id={id} tone={{ "--cbg": bg, "--cacc": acc }}>
      <div className="fr-profile">
        <figure>
          <img src={asset(photo)} alt={name} style={photoPos ? { objectPosition: photoPos } : undefined} />
        </figure>
        <div className="fr-profile-copy">
          <p className="fr-kicker">{kicker}</p>
          <h1>{name}</h1>
          <div className="fr-chips">
            {chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
          <p className="fr-desc">{desc}</p>
          <div className="fr-stats">
            {stats.map((stat) => (
              <div key={stat.p}>
                <p>{stat.p}</p>
                <strong>{stat.v}</strong>
                {stat.extra.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            ))}
          </div>
          {collabs.length > 0 ? (
            <ul className="fr-collabs">
              {collabs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {videos.length > 0 ? (
            <div className="fr-videos">
              {videos.map((video) => (
                <article key={video.title}>
                  <img src={asset(video.img)} alt="" />
                  <p>{video.tag}</p>
                  <h2>{video.title}</h2>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </Slide>
  );
}

export function LaPorteCover() {
  return (
    <Slide id="cover">
      <div className="fr-cover">
        <FarMark size={88} />
        <h1>Groupe La Porte</h1>
        <p className="fr-tag">Fondé par CYRILmp4</p>
      </div>
    </Slide>
  );
}

const ENTITIES = [
  { name: "La Porte CYRILmp4", body: "Développement des chaînes CYRILmp4 et CYRILstudio et des réseaux associés.", tone: "is-on" },
  { name: "La Porte Production", body: "Production de vidéos web : documentaires, clips, courts-métrages." },
  { name: "La Porte Académie", body: "Formations concrètes élaborées par des professionnels du web." },
  { name: "La Porte Beta", body: "Lancement rapide de produits pour la culture web." },
  { name: "FAR", body: "L’agence créateurs : développement, stratégie, structure, sur-mesure." },
  { name: "Nouvelle entité 2027", body: "Confidentiel", tone: "is-next" },
];

export function LaPorteGroup() {
  return (
    <Slide id="groupe">
      <div className="fr-page">
        <div className="fr-group-copy">
          <div className="fr-group-intro">
            <p className="fr-kicker">Le groupe</p>
            <h1>Groupe La Porte.</h1>
            <p>
              Cyril a fondé le Groupe La Porte. Créateur depuis 15 ans, il réunit dans le même écosystème ses chaînes, la production, la formation, les produits et l’accompagnement des créateurs.
            </p>
            <p>
              FAR est l’agence du groupe. L’accompagnement est à 360°, pour que les créateurs se concentrent sur la création. Elle prolonge un premier projet d’agence mené aux côtés d’Amixem.
            </p>
          </div>
          <div className="fr-group-bottom">
            <p className="fr-group">Groupe La Porte <span>fondé par Cyril</span></p>
            <div className="fr-links" aria-hidden="true">
              <span className="fr-stem" />
              <span className="fr-rail" />
              {ENTITIES.map((entity) => (
                <span key={entity.name} className={entity.tone ? `fr-drop ${entity.tone}` : "fr-drop"} />
              ))}
            </div>
            <div className="fr-entities">
              {ENTITIES.map((entity) => (
                <article key={entity.name} className={entity.tone || ""}>
                  {entity.note ? <p className="fr-conf">{entity.note}</p> : null}
                  <h2>{entity.name}</h2>
                  <p>{entity.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
        <figure>
          <img src={asset("/havas/cyril-portrait.jpg")} alt="Cyril, fondateur du Groupe La Porte" />
        </figure>
      </div>
    </Slide>
  );
}

export function LaPorteCyril() {
  return (
    <Profile
      id="cyrilmp4"
      bg="#0F3B58"
      acc="#6ECBFF"
      name="CYRILmp4"
      photo="/cyrilmp4.webp"
      chips={["Exploration", "Voyages", "Docu / vlog"]}
      desc="Cyril propose sur sa chaîne des contenus très diversifiés mélangeant exploration, voyages, divertissement et gaming. Passionné et engagé, il partage ses passions avec sa communauté depuis 15 ans."
      stats={[
        { p: "YouTube", v: S.mp4.youtube, extra: ["abonnés · 27 octobre 2026", `Moyenne, 10 dernières vidéos : ${S.mp4.youtubeAvg}`] },
        { p: "Instagram", v: S.mp4.instagram, extra: ["abonnés", "compteur public · octobre 2026"] },
      ]}
      videos={[
        { img: "/havas/laporte-mp4-amerique.jpg", tag: "Docu / vlog", title: "Je suis allé dans l’Amérique qui fait peur à Internet" },
        { img: "/havas/laporte-mp4-ny.jpg", tag: "Docu / vlog", title: "Le cauchemar des minis-appartements de New York !" },
        { img: "/havas/mp4-thumb1.jpg", tag: "Docu / vlog", title: "100H dans un lac radioactif créé par une bombe nucléaire !" },
      ]}
      collabs={[
        "Concepts dédiés et expériences insolites de luxe.",
        "Partenariats emblématiques annuels : sport, montres, automobile, matériel de voyage, téléphonie.",
        "Collaborations autour de ses marques propres, Tryhard et La Porte Académie.",
      ]}
    />
  );
}

export function LaPorteStudio() {
  return (
    <Profile
      id="cyrilstudio"
      bg="#37246B"
      acc="#B49CFF"
      name="CYRILstudio"
      photo="/havas/cyrilstudio-avatar.jpg"
      chips={["Gaming", "Tests", "Découvertes"]}
      desc="Avec près de 15 ans de passion partagée, Cyril embarque dans un univers 100 % jeux vidéo : tests, découvertes, défis et fun. Il partage ses coups de cœur et ses aventures gaming avec sa communauté."
      stats={[{ p: "YouTube", v: S.studio.youtube, extra: ["abonnés · 27 octobre 2026", `Moyenne, 10 dernières vidéos : ${S.studio.youtubeAvg}`] }]}
      videos={[
        { img: "/havas/laporte-studio-cheats.jpg", tag: "Gaming", title: "Je teste les PIRES cheats en jeu !" },
        { img: "/havas/laporte-studio-inutiles.jpg", tag: "Test d’objets", title: "J’ai testé les trucs de gamer les plus INUTILES (ou pas ?)" },
        { img: "/havas/laporte-studio-temu.jpg", tag: "Test d’objets", title: "J’ai testé les CONTREFAÇONS de TEMU !" },
      ]}
      collabs={[
        "Intégrations et concepts dédiés au sein de ses formats gaming (dont « La chute de »).",
        "Partenariats emblématiques annuels avec les acteurs du gaming et de la tech.",
      ]}
    />
  );
}

function pct(n) {
  return `${n.toFixed(1).replace(".", ",")} %`;
}

function Audience({ id, bg, acc, name, photo, periods, unspecified }) {
  return (
    <Slide id={id} tone={{ "--cbg": bg, "--cacc": acc }}>
      <div className="fr-profile fr-audience">
        <figure>
          <img src={asset(photo)} alt={name} />
        </figure>
        <div className="fr-profile-copy">
          <p className="fr-kicker">Audience YouTube · 27 octobre 2026</p>
          <h1>{name}</h1>
          <p className="fr-aud-lead">Parts des vues. Trois fenêtres : 28 jours, 90 jours, depuis le 1er janvier 2026.</p>
          <div className="fr-aud-cols">
            {periods.map((period) => (
              <article key={period.label}>
                <p className="fr-aud-when">{period.label}</p>
                <p className="fr-aud-range">{period.range}</p>
                <p className="fr-aud-k">Genre</p>
                <div className="fr-aud-split">
                  <div>
                    <span>Hommes</span>
                    <strong>{pct(period.h)}</strong>
                  </div>
                  <div>
                    <span>Femmes</span>
                    <strong>{pct(period.f)}</strong>
                  </div>
                </div>
                <div className="fr-aud-gbar" aria-hidden="true">
                  <i className="is-h" style={{ flex: period.h }} />
                  <i className="is-f" style={{ flex: period.f }} />
                  <i className="is-x" style={{ flex: Math.max(0.2, +(100 - period.h - period.f).toFixed(1)) }} />
                </div>
                <p className="fr-aud-k">Âge</p>
                <div className="fr-aud-agebar" aria-hidden="true">
                  {period.age.map((share, index) => (
                    <i key={index} className={index === 2 ? "is-core" : ""} style={{ flex: share }} />
                  ))}
                </div>
                <p className="fr-aud-core"><b>25–34 ans</b> {pct(period.age[2])}</p>
                <p className="fr-aud-next">18–24 · {pct(period.age[1])} · 35–44 · {pct(period.age[3])}</p>
                <p className="fr-aud-k">Pays</p>
                <ul className="fr-aud-geo">
                  {period.geo.map(([country, share]) => (
                    <li key={country}>
                      <span>{country}</span>
                      <b>{pct(share)}</b>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="fr-aud-note">YouTube Studio, parts des vues. Genre non renseigné : {unspecified}.</p>
        </div>
      </div>
    </Slide>
  );
}

const MP4_AUDIENCE = [
  {
    label: "28 jours",
    range: "30 sept. – 27 oct.",
    h: 85.9,
    f: 13.7,
    age: [5.5, 17.9, 42.7, 18.8, 9.4, 3.9, 1.7],
    geo: [["France", 78.0], ["Belgique", 6.5], ["Canada", 4.6], ["Suisse", 2.9]],
  },
  {
    label: "90 jours",
    range: "30 juil. – 27 oct.",
    h: 84.3,
    f: 15.2,
    age: [6.6, 19.3, 42.2, 18.1, 9.1, 3.3, 1.5],
    geo: [["France", 77.6], ["Belgique", 6.7], ["Canada", 4.7], ["Suisse", 2.6]],
  },
  {
    label: "Début 2026",
    range: "1er janv. – 27 oct.",
    h: 83.4,
    f: 16.1,
    age: [7.0, 21.2, 41.6, 17.4, 8.8, 2.7, 1.2],
    geo: [["France", 76.4], ["Belgique", 6.6], ["Canada", 4.9], ["Suisse", 2.4]],
  },
];

const STUDIO_AUDIENCE = [
  {
    label: "28 jours",
    range: "30 sept. – 27 oct.",
    h: 88.5,
    f: 11.0,
    age: [6.2, 20.8, 45.7, 17.8, 7.0, 1.8, 0.8],
    geo: [["France", 78.9], ["Belgique", 7.2], ["Canada", 4.5], ["Suisse", 2.3]],
  },
  {
    label: "90 jours",
    range: "30 juil. – 27 oct.",
    h: 87.6,
    f: 11.9,
    age: [6.3, 20.3, 45.1, 18.3, 7.4, 1.8, 0.8],
    geo: [["France", 78.6], ["Belgique", 7.3], ["Canada", 4.7], ["Suisse", 2.2]],
  },
  {
    label: "Début 2026",
    range: "1er janv. – 27 oct.",
    h: 88.4,
    f: 11.1,
    age: [6.2, 21.0, 44.6, 18.2, 7.4, 1.7, 0.8],
    geo: [["France", 77.5], ["Belgique", 7.1], ["Canada", 5.0], ["Suisse", 2.2]],
  },
];

export function LaPorteCyrilAudience() {
  return (
    <Audience
      id="cyrilmp4-audience"
      bg="#0F3B58"
      acc="#6ECBFF"
      name="CYRILmp4"
      photo="/cyrilmp4.webp"
      periods={MP4_AUDIENCE}
      unspecified="0,4 % sur 28 jours, 0,5 % ensuite"
    />
  );
}

export function LaPorteStudioAudience() {
  return (
    <Audience
      id="cyrilstudio-audience"
      bg="#37246B"
      acc="#B49CFF"
      name="CYRILstudio"
      photo="/havas/cyrilstudio-avatar.jpg"
      periods={STUDIO_AUDIENCE}
      unspecified="0,5 % sur les trois fenêtres"
    />
  );
}

export function LaPorteBusiness() {
  return (
    <Slide id="cyrilaporte" tone={{ "--cbg": "#12382C", "--cacc": "#F2C14E" }}>
      <div className="fr-profile">
        <figure>
          <img src={asset("/havas/cyril-portrait.jpg")} alt="Cyril" style={{ objectPosition: "center 30%" }} />
        </figure>
        <div className="fr-profile-copy">
          <p className="fr-kicker">Confidentiel · 2027</p>
          <h1>CYRILaporte</h1>
          <div className="fr-chips">
            <span>Business</span>
            <span>Confidentiel</span>
          </div>
          <div className="fr-launch">
            <p>Chaîne focus business.</p>
            <strong>Ouverture</strong>
            <span>1er semestre 2027</span>
          </div>
        </div>
      </div>
    </Slide>
  );
}
