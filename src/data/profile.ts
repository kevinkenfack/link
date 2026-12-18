// Toutes mes informations personnelles vivent ici : modifie ce fichier et la page, la fiche contact et le dock suivent.
export type SocialNetwork = "github" | "instagram" | "x" | "linkedin" | "threads";

export const profile = {
  firstName: "Kevin",
  lastName: "Kenfack",
  fullName: "Kevin Kenfack",
  city: "Douala",
  title: { fr: "Designer et développeur logiciel", en: "Designer & software developer" },
  bio: {
    fr: "Designer et développeur logiciel à Douala. Je conçois des expériences soignées et des applications web et mobiles simples, rapides et utiles.",
    en: "Designer and software developer in Douala. I craft thoughtful experiences and simple, fast and useful web and mobile apps.",
  },
  github: "kevinkenfack",
  avatar: "https://github.com/kevinkenfack.png",
  phone: "+237696929443",
  email: "kevinkenfackjoel@gmail.com",
  portfolio: "https://kenfack.me",
  // Réseaux affichés dans le dock et ajoutés à la fiche contact, dans cet ordre. Laisse une adresse vide pour la masquer.
  socials: [
    { network: "github", name: "GitHub", url: "https://github.com/kevinkenfack" },
    { network: "instagram", name: "Instagram", url: "https://instagram.com/kevinkenfackjoel" },
    { network: "x", name: "X", url: "https://x.com/thekenfack" },
    { network: "linkedin", name: "LinkedIn", url: "https://linkedin.com/in/joelkevinkenfack" },
    // Adresse provisoire demandée : à remplacer par le vrai profil Threads.
    { network: "threads", name: "Threads", url: "https://threads.net/@kevinkenfack" },
  ] satisfies { network: SocialNetwork; name: string; url: string }[],
};

export const activeSocials = profile.socials.filter((s) => s.url);
