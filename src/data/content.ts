// Tout le contenu de la page vit ici : liens, apps, quiz et textes FR/EN.
// Les composants React consomment directement ces données.

export const content = {
  timeZone: "Africa/Douala",

  // Organiser l'écran (appui long, icônes et widgets qui tremblent, glisser-déposer).
  // Désactivé : passe à true pour le réactiver, le code est toujours en place.
  organize: false,

  qea: "https://www.youtube.com/@QuizEtAnecdotes",

  // Le bouton Contact ouvre la fiche contact ; nom, téléphone et email viennent de src/data/profile.ts.
  contact: {
    icon: "assets/img/apps/contact.svg",
  },

  // Mes collaborations (marques partenaires). Chacune a sa propre icône sur l'écran d'accueil,
  // comme une app. Pour en ajouter une, ajoute un objet ici (et son icône carrée dans
  // assets/img/apps/) ; rien d'autre à toucher. Le premier lien est le bouton principal.
  // Sa fiche reste une fiche de collab (« Collaboration commerciale »).
  collabs: [
    {
      id: "lysties",
      name: "Lysties",
      icon: "assets/img/apps/lysties.svg",
      subtitle: { fr: "Collaboration commerciale", en: "Paid partnership" },
      description: {
        fr: "L’appli pour savoir où sortir au Cameroun : restos, cafés, lounges et balades à Douala et Yaoundé, avec les photos et les avis des gens qui y sont allés.",
        en: "The app to find where to go out in Cameroon: restaurants, cafés, lounges and outings in Douala and Yaoundé, with photos and reviews from people who have been there.",
      },
      // Liens marqués « lndev » pour que Lysties voie les visiteurs venus de mes comptes : paramètres UTM sur le site,
      // « referrer » sur Google Play (remonte dans la Play Console). L'App Store ne garde une source qu'avec le jeton
      // fournisseur (pt) de Lysties : on ne l'a pas, d'où le « ct » seul (sans effet tant que pt manque).
      links: [
        {
          kind: "site",
          url: "https://lysties.com/?utm_source=lndev&utm_medium=link_in_bio&utm_campaign=lndev_collab&ref=lndev",
          label: { fr: "Découvrir Lysties", en: "Discover Lysties" },
        },
        { kind: "appStore", url: "https://apps.apple.com/app/lysties/id6824955261?ct=lndev" },
        {
          kind: "googlePlay",
          url: "https://play.google.com/store/apps/details?id=com.lysties.mobile&referrer=utm_source%3Dlndev%26utm_medium%3Dlink_in_bio%26utm_campaign%3Dlndev_collab",
        },
      ],
    },
    {
      id: "saily",
      name: "Saily",
      icon: "assets/img/apps/saily.svg",
      subtitle: { fr: "Collaboration commerciale", en: "Paid partnership" },
      description: {
        fr: "L’appli que j’utilise en voyage : une eSIM à installer avant de partir, pour avoir internet dès l’atterrissage, sans chercher de puce sur place. Avec mon code, 5 $ de réduction sur ton premier forfait.",
        en: "The app I use when I travel: an eSIM you install before you leave, so you’re online as soon as you land, without hunting for a local SIM. With my code, $5 off your first plan.",
      },
      code: "LNDEV",
      links: [
        {
          kind: "site",
          url: "https://saily.com/creator/?coupon=lndev",
          label: { fr: "Installer Saily", en: "Get Saily" },
        },
      ],
    },
  ],

  apps: {
    doodly: {
      name: "Doodly",
      icon: "assets/img/apps/doodly.png",
      platforms: { fr: "Web", en: "Web" },
      description: {
        fr: "Plus de 242 millions de combinaisons de traits possibles pour créer l’avatar parfait. Gratuit, à utiliser dans n’importe quelle app.",
        en: "242M+ possible trait combos to create your perfect avatar. Free to use in any app.",
      },
      links: [
        { kind: "site", url: "https://doodly-nine.vercel.app" },
        { kind: "github", url: "https://github.com/kevinkenfack/doodly" },
      ],
    },
    mimo: {
      name: "Mimo",
      icon: "assets/img/apps/mimo.png",
      platforms: { fr: "Web et open source", en: "Web and open source" },
      description: {
        fr: "Un système d’avatars open source qui génère des personnages uniques et animés à partir de n’importe quelle chaîne de texte.",
        en: "An open source avatar system that generates unique, animated characters from any string.",
      },
      links: [
        { kind: "site", url: "https://mimoid.fun" },
        { kind: "github", url: "https://github.com/kevinkenfack/mimo" },
      ],
    },
    shadstart: {
      name: "Shadstart",
      icon: "assets/img/apps/shadstart.png",
      platforms: { fr: "Web", en: "Web" },
      description: {
        fr: "Un starter pour lancer plus vite des apps shadcn/ui, avec la configuration ennuyeuse déjà faite.",
        en: "A starter to ship shadcn/ui apps faster, with the boring setup already done.",
      },
      links: [{ kind: "site", url: "https://shadstart.kenfack.me" }],
    },
    pictomiz: {
      name: "Pictomiz",
      icon: "assets/img/apps/pictomiz.png",
      platforms: { fr: "Web", en: "Web" },
      description: {
        fr: "Crée un visuel de campagne, partage un lien ou un QR code, et laisse tes soutiens y ajouter leur photo pour le partager à leur tour.",
        en: "Build a campaign visual, share one link or QR code, and let your supporters add their photo and share it with their own network.",
      },
      links: [{ kind: "site", url: "https://pictomiz.com" }],
    },
  },

  // Questions reprises des épisodes publiés de Quiz et Anecdotes (sources vérifiées dans release-reel).
  quiz: [
    {
      fr: {
        q: "Combien de cœurs a une pieuvre ?",
        options: ["1", "2", "3", "8"],
        fact: "Deux cœurs envoient le sang vers les branchies, le troisième vers le reste du corps. Et son sang est bleu, grâce à une protéine riche en cuivre !",
      },
      en: {
        q: "How many hearts does an octopus have?",
        options: ["1", "2", "3", "8"],
        fact: "Two pump blood to the gills, the third to the rest of the body. And its blood is blue, thanks to a copper-rich protein!",
      },
      answer: 2,
    },
    {
      fr: {
        q: "Quelle est la capitale de l’Australie ?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        fact: "Canberra est née d’un compromis entre Sydney et Melbourne, qui voulaient toutes les deux le titre. On a construit une ville neuve à partir de 1913 !",
      },
      en: {
        q: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        fact: "Canberra was born from a compromise between Sydney and Melbourne, which both wanted the title. A brand-new city was built from 1913!",
      },
      answer: 2,
    },
    {
      fr: {
        q: "Quel est le plus grand désert du monde ?",
        options: ["Le Sahara", "Le Gobi", "L’Antarctique", "Le Kalahari"],
        fact: "Un désert, c’est un endroit où il ne pleut presque pas, même s’il fait froid. L’Antarctique fait 14 millions de km², le Sahara environ 9 millions.",
      },
      en: {
        q: "What is the largest desert in the world?",
        options: ["The Sahara", "The Gobi", "Antarctica", "The Kalahari"],
        fact: "A desert is a place where it barely rains, even if it is cold. Antarctica covers 14 million km², the Sahara about 9 million.",
      },
      answer: 2,
    },
    {
      fr: {
        q: "Combien de langues parle-t-on au Cameroun ?",
        options: ["2", "Environ 40", "Environ 120", "Plus de 250"],
        fact: "Plus de 250 langues… et seulement deux officielles : le français et l’anglais. En Afrique, seul le Nigeria en compte plus !",
      },
      en: {
        q: "How many languages are spoken in Cameroon?",
        options: ["2", "About 40", "About 120", "More than 250"],
        fact: "More than 250 languages… and only two official ones: French and English. In Africa, only Nigeria has more!",
      },
      answer: 3,
    },
    {
      fr: {
        q: "En 1960, combien de pays africains deviennent indépendants ?",
        options: ["5", "11", "17", "25"],
        fact: "On l’appelle l’année de l’Afrique ! Le 1er janvier, c’est le Cameroun qui ouvre le bal.",
      },
      en: {
        q: "In 1960, how many African countries became independent?",
        options: ["5", "11", "17", "25"],
        fact: "It is called the Year of Africa! On January 1, Cameroon was the first.",
      },
      answer: 2,
    },
    {
      fr: {
        q: "En 1324, quel empereur africain a fait chuter le prix de l’or au Caire ?",
        options: ["Soundiata Keïta", "Mansa Moussa", "Sonni Ali Ber", "Askia Mohammed"],
        fact: "L’empereur du Mali allait à La Mecque avec des chameaux chargés d’or. Il en a tant dépensé au Caire que l’or y a perdu de sa valeur pendant une douzaine d’années !",
      },
      en: {
        q: "In 1324, which African emperor made the price of gold drop in Cairo?",
        options: ["Sundiata Keita", "Mansa Musa", "Sonni Ali Ber", "Askia Mohammad"],
        fact: "The emperor of Mali was travelling to Mecca with camels loaded with gold. He spent so much in Cairo that gold lost value there for about a dozen years!",
      },
      answer: 1,
    },
    {
      fr: {
        q: "Combien de temps met la lumière du Soleil pour arriver sur Terre ?",
        options: ["8 secondes", "8 heures", "8 jours", "8 minutes"],
        fact: "Le Soleil que tu vois, c’est donc celui d’il y a 8 minutes ! La lumière de la Lune, elle, arrive en à peine plus d’une seconde.",
      },
      en: {
        q: "How long does sunlight take to reach Earth?",
        options: ["8 seconds", "8 hours", "8 days", "8 minutes"],
        fact: "So the Sun you see is the Sun from 8 minutes ago! Moonlight takes just over a second.",
      },
      answer: 3,
    },
    {
      fr: {
        q: "Quel est le seul os du corps qui n’est relié à aucun autre os ?",
        options: ["La rotule", "Le coccyx", "L’os hyoïde", "L’étrier"],
        fact: "Il est dans le cou, sous la langue, tenu seulement par des muscles et des ligaments. Il t’aide à avaler et à parler.",
      },
      en: {
        q: "Which is the only bone in the body not connected to any other bone?",
        options: ["The kneecap", "The tailbone", "The hyoid bone", "The stirrup"],
        fact: "It sits in the neck, under the tongue, held only by muscles and ligaments. It helps you swallow and speak.",
      },
      answer: 2,
    },
    {
      fr: {
        q: "Que veut dire le nom Wi-Fi ?",
        options: ["Wireless Fidelity", "Wide Field", "Wireless Finder", "Rien du tout"],
        fact: "C’est un nom de marque, inventé en 1999 par une agence de pub pour rappeler la hi-fi. « Wireless Fidelity » ? Un slogan ajouté après coup, et vite abandonné !",
      },
      en: {
        q: "What does the name Wi-Fi stand for?",
        options: ["Wireless Fidelity", "Wide Field", "Wireless Finder", "Nothing at all"],
        fact: "It is a brand name, invented in 1999 by an ad agency to echo hi-fi. “Wireless Fidelity”? A tagline added afterwards, and quickly dropped!",
      },
      answer: 3,
    },
    {
      fr: {
        q: "De quel pays vient le premier grand maître d’échecs d’Afrique subsaharienne ?",
        options: ["Zambie", "Nigeria", "Afrique du Sud", "Kenya"],
        fact: "Il s’appelle Amon Simutowe : il a obtenu sa dernière norme de grand maître en 2007.",
      },
      en: {
        q: "Which country is sub-Saharan Africa’s first chess grandmaster from?",
        options: ["Zambia", "Nigeria", "South Africa", "Kenya"],
        fact: "His name is Amon Simutowe: he earned his final grandmaster norm in 2007.",
      },
      answer: 0,
    },
    {
      fr: {
        q: "À l’origine, le ketchup était une sauce à base de… ?",
        options: ["Tomate", "Mangue", "Poisson", "Piment"],
        fact: "Une sauce de poisson fermenté venue d’Asie, et son nom vient du chinois. La première recette à la tomate n’arrive qu’en 1812, aux États-Unis !",
      },
      en: {
        q: "Originally, ketchup was a sauce made from…?",
        options: ["Tomato", "Mango", "Fish", "Chili"],
        fact: "A fermented fish sauce from Asia, and its name comes from Chinese. The first tomato recipe only appeared in 1812, in the United States!",
      },
      answer: 2,
    },
    {
      fr: {
        q: "Quel a été le premier pays africain en demi-finale de Coupe du monde ?",
        options: ["Cameroun", "Sénégal", "Ghana", "Maroc"],
        fact: "C’était en 2022, après avoir sorti l’Espagne puis le Portugal. Avant, le Cameroun, le Sénégal et le Ghana s’étaient arrêtés en quarts.",
      },
      en: {
        q: "Which was the first African country to reach a World Cup semi-final?",
        options: ["Cameroon", "Senegal", "Ghana", "Morocco"],
        fact: "It was in 2022, after knocking out Spain and then Portugal. Before that, Cameroon, Senegal and Ghana had stopped in the quarter-finals.",
      },
      answer: 3,
    },
    {
      fr: {
        q: "Quel pays a un drapeau carré ?",
        options: ["Le Danemark", "L’Italie", "La Suisse", "Le Japon"],
        fact: "Avec le Vatican, ce sont les deux seuls drapeaux nationaux carrés. Et le drapeau de la Croix-Rouge ? C’est le drapeau suisse aux couleurs inversées !",
      },
      en: {
        q: "Which country has a square flag?",
        options: ["Denmark", "Italy", "Switzerland", "Japan"],
        fact: "Along with Vatican City’s, it is one of only two square national flags. And the Red Cross flag? It is the Swiss flag with the colours reversed!",
      },
      answer: 2,
    },
    {
      fr: {
        q: "Quelle planète met plus de temps à tourner sur elle-même qu’à faire le tour du Soleil ?",
        options: ["Mars", "Jupiter", "Vénus", "Neptune"],
        fact: "Un tour sur elle-même : 243 jours. Le tour du Soleil : 225 seulement ! Et elle tourne à l’envers : là-bas, le Soleil se lève à l’ouest.",
      },
      en: {
        q: "Which planet takes longer to spin once than to orbit the Sun?",
        options: ["Mars", "Jupiter", "Venus", "Neptune"],
        fact: "One spin takes 243 days, one orbit only 225! And it spins backwards: there, the Sun rises in the west.",
      },
      answer: 2,
    },
  ],

  i18n: {
    fr: {
      title: "Les liens de {fullName}",
      description: "Mes apps, mes projets et mes réseaux au même endroit.",
      dateLine: "{date}, à Douala",
      clockLabel: "Heure à Douala : {time}",
      langLabel: "Langue",
      appsLabel: "Mes apps",
      moreLabel: "Travail et contact",
      networksLabel: "Mes réseaux",
      privacy: "Confidentialité",
      portfolio: "Portfolio",
      github: "GitHub",
      contact: "Contact",
      contactLabel: "Contacter {fullName}",
      contactSub: "{fullName} · {city}",
      contactDesc:
        "Pour un projet, une collab ou juste dire bonjour : enregistre ma fiche ou écris-moi.",
      contactSave: "Enregistrer mon contact",
      contactSaveDetail: "Tél., email, site et réseaux",
      contactSaved: "Ajouté",
      contactEmail: "M’écrire",
      contactCall: "M’appeler",
      contactWebsite: "Site web",
      code: "Mon code",
      copy: "Copier",
      copied: "Copié",
      followOn: "{fullName} sur {name}",
      close: "Fermer",
      themeDark: "Activer le thème sombre",
      themeLight: "Activer le thème clair",
      link_site: "Ouvrir le site",
      link_appStore: "App Store",
      link_googlePlay: "Google Play",
      link_chrome: "Chrome Web Store",
      link_edge: "Microsoft Edge",
      link_firefox: "Firefox",
      link_github: "Code source sur GitHub",
      qeaTitle: "Quiz et Anecdotes",
      qeaSub: "Une question de ma chaîne YouTube",
      qeaRight: "Bonne réponse !",
      qeaWrong: "Raté. La bonne réponse : {answer}",
      qeaNext: "Une autre",
      qeaWatch: "Voir la chaîne",
      editDone: "OK",
      editReset: "Réinitialiser",
      editOn: "Mode organisation : fais glisser les icônes pour les ranger, puis touche OK.",
      editOff: "Disposition enregistrée.",
      editMoved: "{name}, position {pos} sur {total}",
    },
    en: {
      title: "{fullName}’s links",
      description: "My apps, my projects and my socials in one place.",
      dateLine: "{date} in Douala",
      clockLabel: "Time in Douala: {time}",
      langLabel: "Language",
      appsLabel: "My apps",
      moreLabel: "Work and contact",
      networksLabel: "My networks",
      privacy: "Privacy",
      portfolio: "Portfolio",
      github: "GitHub",
      contact: "Contact",
      contactLabel: "Contact {fullName}",
      contactSub: "{fullName} · {city}",
      contactDesc: "For a project, a collab or just to say hi: save my card or drop me an email.",
      contactSave: "Save my contact",
      contactSaveDetail: "Phone, email, website & socials",
      contactSaved: "Added",
      contactEmail: "Email me",
      contactCall: "Call me",
      contactWebsite: "Website",
      code: "My code",
      copy: "Copy",
      copied: "Copied",
      followOn: "{fullName} on {name}",
      close: "Close",
      themeDark: "Switch to dark theme",
      themeLight: "Switch to light theme",
      link_site: "Open the website",
      link_appStore: "App Store",
      link_googlePlay: "Google Play",
      link_chrome: "Chrome Web Store",
      link_edge: "Microsoft Edge",
      link_firefox: "Firefox",
      link_github: "Source code on GitHub",
      qeaTitle: "Quiz et Anecdotes",
      qeaSub: "A question from my YouTube channel (in French)",
      qeaRight: "Correct!",
      qeaWrong: "Not quite. The answer: {answer}",
      qeaNext: "Another one",
      qeaWatch: "Watch the channel",
      editDone: "Done",
      editReset: "Reset",
      editOn: "Edit mode: drag the icons to arrange them, then press Done.",
      editOff: "Layout saved.",
      editMoved: "{name}, position {pos} of {total}",
    },
  },
};
