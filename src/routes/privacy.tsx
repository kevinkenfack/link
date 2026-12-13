import { createFileRoute, Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";

const title = `Confidentialité | ${profile.fullName}`;
const description = `Informations sur la confidentialité du site de ${profile.fullName}.`;

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="e6-legal-wrap">
      <div className="e6-legal e6-slab">
        <Link to="/" className="e6-legal-back e6-card">
          Retour à l’accueil
        </Link>
        <article lang="fr" aria-labelledby="privacy-title">
          <h1 id="privacy-title">Confidentialité</h1>
          <p className="e6-legal-date">Dernière mise à jour : 12 décembre 2026</p>
          <p>
            Ce site présente les projets, les applications et les liens de {profile.fullName},{" "}
            {profile.title.fr.toLowerCase()} à {profile.city}.
          </p>
          <h2>Contact et liens externes</h2>
          <p>
            Les boutons de contact ouvrent votre application de messagerie ou de téléphone. La fiche
            contact télécharge mes coordonnées sur votre appareil ; elle ne m’envoie pas vos
            informations. Si vous m’écrivez, j’utilise les informations que vous fournissez pour
            répondre à votre demande.
          </p>
          <p>
            L’accueil charge ma photo depuis GitHub, qui reçoit les informations techniques
            nécessaires à la requête, notamment votre adresse IP. Les statistiques publiques
            d’échecs sont récupérées par ce site auprès de Chess.com. Les liens vers mes projets et
            réseaux ouvrent des sites externes, soumis à leurs propres règles de confidentialité.
          </p>
          <h2>Statistiques de visite</h2>
          <p>
            Une fois le site publié, Lovable collecte pour moi les pages consultées, la provenance
            des visiteurs, leur pays, navigateur, système d’exploitation et type d’appareil, la
            durée des visites, la vitesse de chargement, les erreurs et les clics sur les liens et
            boutons.
          </p>
          <p>
            Ces statistiques n’utilisent aucun cookie, ne stockent rien sur votre appareil, ne
            conservent pas votre adresse IP et ne permettent pas de vous identifier. Les données
            détaillées sont conservées pendant 90 jours et les résumés quotidiens pendant un an.
          </p>
          <p>
            Nous enregistrons les clics et autres actions pour chaque visiteur, sauf si son
            navigateur transmet un signal Global Privacy Control. Nous comptons les statistiques de
            visite de base pour chaque visiteur : pages consultées, temps passé, vitesse de
            chargement et erreurs. Cela n’utilise aucun cookie et ne permet pas de vous identifier.
          </p>
          <p>
            Lovable collecte ces données pour nous. Sa{" "}
            <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">
              politique de confidentialité
            </a>{" "}
            explique comment elles sont traitées.
          </p>
          <h2>Cookie d’hébergement</h2>
          <p>
            Notre hébergeur utilise un cookie strictement nécessaire. Il garantit que chaque page
            chargée provient de la même version du site. Il ne contient aucune information sur vous
            et expire dans un délai de 7 jours.
          </p>
          <h2>Me contacter</h2>
          <p>
            Pour toute question concernant vos informations, contactez {profile.fullName} :{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
          <p>
            <a href={profile.portfolio}>{new URL(profile.portfolio).hostname}</a>
          </p>
        </article>
        <article lang="en" aria-labelledby="privacy-title-en">
          <h2 id="privacy-title-en" className="e6-legal-language-title">
            Privacy policy
          </h2>
          <p className="e6-legal-date">Last updated: December 12, 2026</p>
          <p>
            This site presents the projects, apps and links of {profile.fullName}, a{" "}
            {profile.title.en.toLowerCase()} in {profile.city}.
          </p>
          <h2>Contact and external services</h2>
          <p>
            Contact buttons open your email or phone app. Downloading my contact card saves my
            details on your device without sending me your information. If you email me, I use the
            information you provide to respond to your request.
          </p>
          <p>
            The home page loads my photo from GitHub, which receives technical request information,
            including your IP address. Public chess statistics are retrieved from Chess.com by this
            site. External projects and social sites have their own privacy policies.
          </p>
          <h2>Visitor statistics</h2>
          <p>
            On the published site, Lovable records pages visited, referrers, country, browser,
            operating system, device type, time on page, page speed, errors and clicks on links and
            buttons. Its analytics uses no cookies, stores nothing on your device, does not keep IP
            addresses and does not identify visitors. Detailed data is kept for 90 days and daily
            summaries for a year.
          </p>
          <p>
            We record clicks and other actions for every visitor, unless your browser sends a Global
            Privacy Control signal. We count basic visit statistics for every visitor: pages
            visited, time on page, page speed and errors. This uses no cookies and doesn’t identify
            you.
          </p>
          <p>
            Lovable collects this data for us.{" "}
            <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">
              Lovable’s privacy policy
            </a>{" "}
            explains how it handles it.
          </p>
          <h2>Hosting cookie</h2>
          <p>
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you
            load comes from the same version of the site. It holds no information about you and
            expires within 7 days.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about your information, contact {profile.fullName}:{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </article>
      </div>
    </main>
  );
}
