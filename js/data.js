/**
 * Contenu du site, en français et en anglais.
 * Tout le texte affiché vient de ce fichier : pour modifier une phrase,
 * c’est ici, dans les deux langues.
 *
 * Images : chaque projet pointe vers un fichier de assets/cases/.
 * Tant que le fichier n’existe pas, un fond neutre s’affiche à la place.
 * Avec un logo (assets/logos/), le visuel est traité comme un packshot :
 * fond ivoire, produit en entier, logo et légende (imageCaption) par-dessus.
 */

const PORTFOLIO_DATA = {
  fr: {
    meta: {
      title: "Fabien Chung · Product Owner PIM & DAM, données produit, data & IA",
      description: "Fabien Chung, Product Owner PIM et DAM : plus de 12 ans d’expérience, dont 8 sur la donnée produit des maisons de luxe et de beauté (Louis Vuitton, Christian Dior Couture, L’Oréal), en data, CRM et IA."
    },
    ui: {
      home: "Accueil",
      langLabel: "Langue",
      navApproach: "Approche",
      navAbout: "À propos",
      navContact: "Me contacter",
      viewCard: "Cartes",
      viewGrid: "Grille",
      gridBack: "Retour aux cartes",
      prevAria: "Projet précédent",
      nextAria: "Projet suivant",
      scrollCue: "Découvrir mon approche",
      cardCta: "Lire le projet",
      openCase: "Ouvrir le projet",
      modalBack: "Retour",
      modalClose: "Fermer le projet",
      modalPrev: "Projet précédent",
      modalNext: "Projet suivant",
      modalContext: "Le contexte",
      modalRole: "Mon rôle",
      modalOutcomes: "Ce que ça a changé",
      modalTools: "Outils",
      modalCtaTitle: "Un projet similaire ?",
      modalCtaText: "Parlons de vos enjeux de donnée produit, de PIM ou de DAM.",
      modalCtaContact: "Me contacter",
      modalNextCase: "Projet suivant"
    },
    profile: {
      name: "Fabien Chung",
      title: "Product Owner PIM & DAM · Données produit, data & IA",
      email: "chung.fabien@gmail.com",
      linkedin: "https://www.linkedin.com/in/fabien-chung-data-enthusiast/"
    },
    projects: [
      {
        id: "louis-vuitton",
        number: "01",
        brand: "Louis Vuitton",
        period: "Depuis 2025",
        position: "Product Owner PIM, côté métier",
        category: "PIM · Retail",
        backgroundWord: "Vuitton",
        image: "assets/cases/louis-vuitton.jpg",
        logo: "assets/logos/louis-vuitton.svg",
        imageCaption: "Sac Neverfull MM · Louis Vuitton",
        shortTitle: "De la conception au déploiement d’un PIM mondial, sur toutes les BU",
        headline: "Donner aux équipes en boutique une donnée produit juste, pour un catalogue qui va de la joaillerie au prêt-à-porter.",
        metrics: [
          { value: "900+ → 250", label: "champs ramenés à 250 attributs dans le modèle", short: "champs → attributs" },
          { value: "170k", label: "références actives dans le PIM" },
          { value: "23", label: "locales, déploiement mondial par zones" },
          { value: "Oct. 2026", label: "mise en production" }
        ],
        context: "Louis Vuitton construit un PIM (Akeneo) commun au digital et aux boutiques. La difficulté tient à la diversité de l’offre : un diamant, un sac en cuir exotique, une montre et une veste n’obéissent pas aux mêmes règles, et chacun doit pourtant être décrit de façon fiable.",
        role: [
          "Porter la voix du Retail dans la conception : ce dont les équipes en boutique ont vraiment besoin, et pourquoi.",
          "Préparer, animer et synthétiser plus de 25 ateliers métier (eMerch, marketing) et une quarantaine d’interviews utilisateurs.",
          "Concevoir le modèle de données produit (attributs, familles, arbres de catégories, canaux) à partir des extraits SAP et PLM.",
          "Traduire des produits très techniques en règles simples : joaillerie (carat, pureté, couleur, pierres de centre multiples), cuirs exotiques, prêt-à-porter.",
          "Analyser la qualité des données sources avec Power BI, avec les équipes MDM, pour la stratégie de migration et de reprise.",
          "Organiser les tests et les décisions : tests des flux entrants et sortants, recette par zone, go / no-go, du pilote Hong Kong à l’Asie, la Chine, l’Europe et le Japon.",
          "Préparer l’adoption : plan de changement par zone, tableaux de bord de contribution, guides de mise à jour, priorisation des traductions par locale."
        ],
        outcomes: [
          "Un modèle produit ramené de plus de 900 champs à 250 attributs, commun à toutes les catégories.",
          "Un modèle qui relie 4 sources amont, 10 systèmes aval et 2 canaux.",
          "Des responsabilités claires entre marketing, industriel, DAM et retail.",
          "Une mise en production en octobre 2026, avec un suivi de la qualité des fiches produit."
        ],
        tools: ["Akeneo", "Power BI", "Algolia", "MuleSoft", "Kafka", "Jira", "Claude"]
      },
      {
        id: "dbm",
        number: "02",
        brand: "DBM",
        period: "2025 - 2026",
        position: "Consultant CRM (freelance)",
        category: "CRM · HubSpot",
        backgroundWord: "DBM",
        image: "assets/cases/dbm.jpg",
        shortTitle: "Réunir une agence de marques et de talents dans un seul CRM HubSpot",
        headline: "Suivre les deals et le chiffre d’affaires de deux entités dans un même outil, sans double saisie.",
        metrics: [
          { value: "670", label: "entreprises réattribuées lors du nettoyage", short: "entreprises réattribuées" },
          { value: "4", label: "types de deals modélisés" },
          { value: "2", label: "entités suivies dans un seul CRM" }
        ],
        context: "DBM réunit une agence de marques et une activité de management de talents. Les deux entités étaient suivies sur Pipedrive, avec des données dispersées et de la double saisie. L’objectif : suivre les deals et le chiffre d’affaires par entité.",
        role: [
          "Cadrer : 3 entretiens terrain, cartographie des processus de vente et de prospection actuels, choix de HubSpot.",
          "Concevoir le modèle de données HubSpot : 4 types de deals, calcul de la double marge entre entités, propriétés personnalisées, 3 licences commerciales et 8 en lecture.",
          "Mettre en œuvre : migration depuis Pipedrive, reprise de l’historique 2025, nettoyage de la base, documentation des processus.",
          "Concevoir des scripts automatisés de récupération de données."
        ],
        outcomes: [
          "Un seul CRM pour les deux entités, avec la double marge calculée entre elles.",
          "L’historique 2025 repris depuis Pipedrive, et 670 entreprises réattribuées.",
          "Des processus de vente documentés."
        ],
        tools: ["HubSpot", "Pipedrive", "Notion"]
      },
      {
        id: "dior",
        number: "03",
        brand: "Christian Dior Couture",
        period: "2020 - 2022",
        position: "Product Owner PIM & Salesforce, IT globale",
        category: "PIM · Gouvernance",
        backgroundWord: "Dior",
        image: "assets/cases/dior.jpg",
        logo: "assets/logos/dior.svg",
        imageCaption: "Sac Lady Dior · Dior",
        shortTitle: "Fiabiliser le PIM et déployer 4 applications de commande",
        headline: "Remettre d’aplomb un PIM devenu trop permissif, et outiller les commandes spéciales des clients les plus exigeants.",
        metrics: [
          { value: "4", label: "applications déployées dans le monde", short: "applications déployées" },
          { value: "6", label: "développeurs encadrés" },
          { value: "15+", label: "événements coordonnés" }
        ],
        context: "Au sein de l’IT globale de Dior, deux chantiers. D’un côté, un PIM dont les règles s’étaient assouplies au fil du temps, au point que la donnée ne reflétait plus la réalité. De l’autre, les commandes spéciales (après-défilé, haute couture, sur-mesure), qui mobilisent l’IT, le merchandising et les opérations.",
        role: [
          "Rationaliser la gouvernance et le modèle du PIM pour que la donnée redevienne fiable.",
          "Redéfinir le flux qui alimente le PIM, ce qui a rendu possible sa migration en SaaS.",
          "Cartographier de bout en bout le parcours des commandes spéciales, entre IT, merchandising et opérations.",
          "Piloter, en tant que Product Owner et lead technique, les applications Salesforce de précommande et de commande : backlog, spécifications, stratégie de test, mise en production.",
          "Former 3 juniors IT et 15 utilisateurs métier."
        ],
        outcomes: [
          "Une donnée produit de nouveau maîtrisée, et un PIM prêt pour le SaaS.",
          "4 applications de commande déployées à l’international.",
          "Les assets 3D intégrés au modèle pour le sur-mesure (couture, cuirs exotiques)."
        ],
        tools: ["Akeneo", "Salesforce Commerce Cloud", "Salesforce Core", "MuleSoft", "Talend", "Algolia", "Adobe AEM"]
      },
      {
        id: "loreal",
        number: "04",
        brand: "L’Oréal",
        period: "2018 - 2020",
        position: "Chef de projet PIM",
        category: "PIM · Multi-marques",
        backgroundWord: "L’Oréal",
        image: "assets/cases/loreal.jpg",
        logo: "assets/logos/loreal.svg",
        imageCaption: "Laque Elnett Satin · L’Oréal Paris",
        shortTitle: "Déployer le PIM de L’Oréal France sur 50 marques",
        headline: "Déployer le PIM pour la France au sein d’un programme mondial, et alimenter une trentaine de distributeurs.",
        metrics: [
          { value: "50", label: "marques déployées, sur 4 divisions", short: "marques déployées" },
          { value: "~30", label: "distributeurs alimentés" },
          { value: "30", label: "utilisateurs formés" }
        ],
        context: "L’Oréal déployait un PIM à l’échelle mondiale. En France, il fallait l’adapter à 50 marques réparties sur 4 divisions, puis diffuser les fiches produit vers les distributeurs, chacun avec ses propres exigences.",
        role: [
          "Recueillir les besoins des marques, mesurer les écarts avec la solution mondiale et arbitrer.",
          "Piloter le paramétrage, puis la diffusion vers une trentaine de distributeurs (GDSN, portails, fichiers).",
          "Encadrer 3 consultants et animer les comités de pilotage."
        ],
        outcomes: [
          "50 marques et 4 divisions déployées.",
          "Des fiches produit diffusées aux distributeurs depuis une source unique.",
          "30 utilisateurs formés."
        ],
        tools: ["Salsify", "OpenText", "GDSN", "Talend", "Power BI"]
      },
      {
        id: "zoulloo",
        number: "05",
        brand: "zoulloo",
        period: "2022 - 2024",
        position: "Co-fondateur",
        category: "Entrepreneuriat",
        backgroundWord: "zoulloo",
        image: "assets/cases/zoulloo.jpg",
        logo: "assets/logos/zoulloo.png",
        shortTitle: "Co-fonder et vendre une marketplace de freelances data",
        headline: "Co-fonder une plateforme qui met en relation les entreprises et des freelances experts de la data et de la connaissance client.",
        metrics: [
          { value: "1 M€", label: "de volume d’affaires" },
          { value: "600 k€", label: "levés" },
          { value: "1 000+", label: "freelances évalués" }
        ],
        context: "Avec zoulloo, j’ai vécu l’autre côté du décor : construire un produit, le vendre et le faire adopter. Une expérience qui nourrit aujourd’hui ma façon d’accompagner les projets.",
        role: [
          "Construire l’offre et la plateforme, de l’idée à la mise en ligne.",
          "Piloter les intégrations clés : HubSpot pour la relation client, Algolia pour la recherche.",
          "Mettre en place le recrutement et l’évaluation des talents : plus de 1 000 profils évalués, 400+ acceptés, 25 tests techniques.",
          "Construire la stratégie BI (3 modèles de données, 5 sources connectées par API) et piloter une équipe de développement de 6 personnes."
        ],
        outcomes: [
          "1 M€ de volume d’affaires et 600 k€ levés.",
          "Plus de 30 clients, dont LVMH et Danone, avec 80 % de réachat.",
          "Une équipe de 7 personnes."
        ],
        tools: ["HubSpot", "Algolia", "Power BI", "Python", "Make", "GCP"]
      },
      {
        id: "bi-data",
        number: "06",
        brand: "BI & Big Data",
        period: "2013 - 2018",
        position: "Consultant puis chef de projet BI & Big Data",
        category: "Data · Décisionnel",
        backgroundWord: "Data",
        image: "assets/cases/bi-data.jpg",
        logos: [
          { src: "assets/logos/invivo.png", alt: "InVivo" },
          { src: "assets/logos/decathlon.svg", alt: "Decathlon" },
          { src: "assets/logos/sncf.svg", alt: "SNCF" },
          { src: "assets/logos/keyrus.png", alt: "Keyrus" }
        ],
        shortTitle: "Construire les outils décisionnels d’InVivo, Decathlon ou SNCF",
        headline: "Cinq ans à construire des outils décisionnels et Big Data pour l’agriculture, la distribution et le transport.",
        metrics: [
          { value: "5 ans", label: "de BI et de Big Data", short: "de BI et Big Data" },
          { value: "90 M", label: "de lignes dans les applications InVivo" },
          { value: "6", label: "grands comptes, de l’agro au transport" }
        ],
        context: "Avant le PIM, j’ai été consultant puis chef de projet BI et Big Data chez Ysance, Keyrus et Beasy, pour InVivo, Soufflet, Decathlon, RueDuCommerce, SNCF et une grande enseigne d’électroménager.",
        role: [
          "Chef de projet BI et Scrum Master chez un grand compte.",
          "InVivo : applications QlikView pour la finance, le marketing, la direction générale et les RH, sur 90 millions de lignes (double calendrier, devises), de la spécification à la maintenance.",
          "Grande enseigne d’électroménager : projet Big Data sur un cluster Hadoop (Hive, HBase, Impala, Elasticsearch) et tableaux de bord."
        ],
        outcomes: [
          "Une double lecture que je garde aujourd’hui : je parle le langage des métiers, et je comprends ce qui se passe sous le capot."
        ],
        tools: ["QlikView", "Qlik Sense", "TM1", "DataStage", "Hadoop", "Elasticsearch"]
      },
      {
        id: "ia",
        number: "07",
        brand: "IA & automatisation",
        period: "Aujourd’hui",
        position: "En mission et en projets personnels",
        category: "IA · Automatisation",
        backgroundWord: "IA",
        image: "assets/cases/ia.jpg",
        shortTitle: "Mettre l’IA au service de la donnée produit et du quotidien",
        headline: "Des agents et des automatisations que je conçois et que j’utilise, en mission comme pour mon activité.",
        metrics: [
          { value: "6", label: "outils reliés à Claude par MCP", short: "outils reliés par MCP" },
          { value: "3", label: "outils développés avec Claude Code" }
        ],
        context: "L’IA fait partie de ma façon de travailler. En mission, elle aide à contrôler et enrichir la donnée produit. Pour mon activité, je construis mes propres agents et automatisations.",
        role: [
          "En mission chez Louis Vuitton : contrôle de cohérence des données joaillerie avec Claude, guides de mise à jour avec prompts prêts à l’emploi pour le métier, cadrage de l’enrichissement automatique des textes produit, revue des fonctionnalités IA avec l’éditeur Akeneo.",
          "Agents auto-hébergés : Raspberry Pi 5 sous Docker faisant tourner Hermes, assistant multi-agents piloté depuis Telegram (tâches planifiées, rappels, suivi de carrière), avec sauvegardes nocturnes et garde-fous.",
          "Domotique pilotée par IA : Home Assistant, Matter, Zigbee2MQTT, MQTT ; Claude Code administre l’installation, avec une documentation partagée entre agents dans Notion.",
          "Automatisation web : outil de matching de profils freelance (API Notion et Playwright), mises à jour LinkedIn automatisées.",
          "Assistants connectés : Claude relié par MCP à Notion, HubSpot, Gmail, Google Agenda, Canva et Google Drive pour la prospection, le CRM et la production de documents."
        ],
        outcomes: [
          "Une pratique concrète de l’IA, que je sais cadrer et expliquer aux équipes métier.",
          "Ce site, développé avec Claude Code."
        ],
        tools: ["Claude Code", "MCP", "Playwright", "Docker", "Home Assistant", "Telegram"]
      }
    ],
    approach: {
      badge: "Approche",
      title: "Entre les métiers et l’IT, je fais le lien.",
      lead: "Un PIM (le référentiel des informations produit) ou un DAM (celui des visuels) ne réussit pas grâce à l’outil, mais grâce aux décisions prises avant de le construire. Mon rôle : prendre de la hauteur, poser les bonnes questions et faire avancer ensemble marketing, opérations, IT et éditeurs.",
      principles: [
        {
          num: "01",
          title: "Cadrer avant de construire",
          text: "Je prends le temps de comprendre les métiers, leurs produits et leurs contraintes. Un cadrage solide coûte moins cher qu’une reconstruction."
        },
        {
          num: "02",
          title: "Parler le langage de chacun",
          text: "Je traduis les besoins métier pour l’IT, et les contraintes techniques en choix clairs pour le métier."
        },
        {
          num: "03",
          title: "Décider, puis faire adopter",
          text: "Rôles, comités, formation : un projet réussi est un projet que les équipes utilisent."
        }
      ]
    },
    about: {
      badge: "À propos",
      title: "Fabien Chung",
      paragraphs: [
        "Product Owner PIM et DAM, j’accompagne depuis plus de 8 ans les maisons de luxe et de beauté sur leur donnée produit : Louis Vuitton, Christian Dior Couture, L’Oréal. En parallèle, je mets en place des CRM HubSpot, comme chez DBM.",
        "Mon parcours a commencé dans la technique, avec la BI et la data, puis s’est poursuivi côté métier. Je comprends ce que vivent les équipes en boutique ou au marketing, et ce que cela implique pour l’IT.",
        "J’ai aussi co-fondé zoulloo, une marketplace de freelances data. Je sais ce que représente un produit à construire, à vendre et à faire adopter.",
        "Au quotidien, je travaille avec l’IA : contrôles de cohérence des données avec Claude en mission, agents auto-hébergés et outils d’automatisation développés avec Claude Code."
      ],
      stats: [
        { value: "12+", label: "ans d’expérience, dont 8 sur la donnée produit" },
        { value: "3", label: "maisons de luxe et de beauté" },
        { value: "50", label: "marques déployées" },
        { value: "FR · EN", label: "français natif, anglais C1" }
      ],
      toolsTitle: "Outils pratiqués",
      tools: ["Akeneo", "Salsify", "Adobe AEM", "Salesforce", "Algolia", "MuleSoft", "HubSpot", "Power BI", "SQL", "Python", "Qlik", "GDSN", "Claude Code", "Jira"]
    },
    contact: {
      badge: "Contact",
      title: "Parlons de votre projet.",
      desc: "Ouvert aux missions freelance comme aux postes à long terme. Basé à Marseille, régulièrement à Paris.",
      emailBtn: "M’écrire",
      linkedinBtn: "LinkedIn",
      copyBtn: "Copier l’adresse",
      toast: "Adresse e-mail copiée"
    },
    footer: {
      place: "Marseille · Paris"
    }
  },

  en: {
    meta: {
      title: "Fabien Chung · PIM & DAM Product Owner, product data, data & AI",
      description: "Fabien Chung, PIM and DAM Product Owner: 12+ years of experience, 8 of them on product data for luxury and beauty houses (Louis Vuitton, Christian Dior Couture, L’Oréal), plus data, CRM and AI."
    },
    ui: {
      home: "Home",
      langLabel: "Language",
      navApproach: "Approach",
      navAbout: "About",
      navContact: "Get in touch",
      viewCard: "Cards",
      viewGrid: "Grid",
      gridBack: "Back to cards",
      prevAria: "Previous project",
      nextAria: "Next project",
      scrollCue: "See my approach",
      cardCta: "Read the case",
      openCase: "Open the case",
      modalBack: "Back",
      modalClose: "Close the case",
      modalPrev: "Previous case",
      modalNext: "Next case",
      modalContext: "The context",
      modalRole: "My role",
      modalOutcomes: "What changed",
      modalTools: "Tools",
      modalCtaTitle: "A similar project?",
      modalCtaText: "Let’s talk about your product data, PIM or DAM challenges.",
      modalCtaContact: "Get in touch",
      modalNextCase: "Next case"
    },
    profile: {
      name: "Fabien Chung",
      title: "PIM & DAM Product Owner · Product data, data & AI",
      email: "chung.fabien@gmail.com",
      linkedin: "https://www.linkedin.com/in/fabien-chung-data-enthusiast/"
    },
    projects: [
      {
        id: "louis-vuitton",
        number: "01",
        brand: "Louis Vuitton",
        period: "Since 2025",
        position: "PIM Product Owner, business side",
        category: "PIM · Retail",
        backgroundWord: "Vuitton",
        image: "assets/cases/louis-vuitton.jpg",
        logo: "assets/logos/louis-vuitton.svg",
        imageCaption: "Neverfull MM bag · Louis Vuitton",
        shortTitle: "Designing and rolling out a global PIM across every business unit",
        headline: "Giving store teams accurate product data, for a catalog that ranges from fine jewelry to ready-to-wear.",
        metrics: [
          { value: "900+ → 250", label: "fields reduced to 250 attributes in the model", short: "fields → attributes" },
          { value: "170k", label: "active SKUs in the PIM" },
          { value: "23", label: "locales, global rollout by region" },
          { value: "Oct. 2026", label: "go-live" }
        ],
        context: "Louis Vuitton is building a PIM (Akeneo) shared by digital and retail. The challenge is the sheer diversity of the offer: a diamond, an exotic leather bag, a watch and a jacket follow different rules, yet each must be described reliably.",
        role: [
          "Bring the Retail voice into the design: what store teams really need, and why.",
          "Prepare, run and synthesize 25+ business workshops (eMerch, marketing) and some forty user interviews.",
          "Design the product data model (attributes, families, category trees, channels) from SAP and PLM extracts.",
          "Turn highly technical products into simple rules: fine jewelry (carat, clarity, color, multiple center stones), exotic leathers, ready-to-wear.",
          "Analyze source data quality with Power BI, alongside the MDM teams, to shape the migration strategy.",
          "Drive testing and decisions: inbound and outbound flow tests, UAT by region, go / no-go, from the Hong Kong pilot to Asia, China, Europe and Japan.",
          "Prepare adoption: change plan for each region, contribution dashboards, update guides, translation priorities by locale."
        ],
        outcomes: [
          "A product model cut from more than 900 fields to 250 attributes, shared by every category.",
          "One model connecting 4 upstream sources, 10 downstream systems and 2 channels.",
          "Clear ownership across marketing, industrial, DAM and retail.",
          "Go-live in October 2026, with ongoing monitoring of product data quality."
        ],
        tools: ["Akeneo", "Power BI", "Algolia", "MuleSoft", "Kafka", "Jira", "Claude"]
      },
      {
        id: "dbm",
        number: "02",
        brand: "DBM",
        period: "2025 - 2026",
        position: "CRM consultant (freelance)",
        category: "CRM · HubSpot",
        backgroundWord: "DBM",
        image: "assets/cases/dbm.jpg",
        shortTitle: "Bringing a brand and talent agency into a single HubSpot CRM",
        headline: "Tracking deals and revenue for two entities in one tool, with no double entry.",
        metrics: [
          { value: "670", label: "companies reassigned during the cleanup", short: "companies reassigned" },
          { value: "4", label: "deal types modeled" },
          { value: "2", label: "entities tracked in one CRM" }
        ],
        context: "DBM brings together a brand agency and a talent management business. Both entities were tracked in Pipedrive, with scattered data and double entry. The goal: track deals and revenue for each entity.",
        role: [
          "Scope: 3 field interviews, mapping of the current sales and prospecting processes, choice of HubSpot.",
          "Design the HubSpot data model: 4 deal types, double margin calculated between entities, custom properties, 3 sales seats and 8 view-only seats.",
          "Implement: migration from Pipedrive, 2025 history import, database cleanup, process documentation.",
          "Design automated data collection scripts."
        ],
        outcomes: [
          "One CRM for both entities, with the double margin calculated between them.",
          "The 2025 history imported from Pipedrive, and 670 companies reassigned.",
          "Documented sales processes."
        ],
        tools: ["HubSpot", "Pipedrive", "Notion"]
      },
      {
        id: "dior",
        number: "03",
        brand: "Christian Dior Couture",
        period: "2020 - 2022",
        position: "PIM & Salesforce Product Owner, Global IT",
        category: "PIM · Governance",
        backgroundWord: "Dior",
        image: "assets/cases/dior.jpg",
        logo: "assets/logos/dior.svg",
        imageCaption: "Lady Dior bag · Dior",
        shortTitle: "Restoring trust in the PIM and rolling out 4 order apps",
        headline: "Fixing a PIM that had become too permissive, and equipping special orders for the most demanding clients.",
        metrics: [
          { value: "4", label: "applications deployed worldwide", short: "applications deployed" },
          { value: "6", label: "developers led" },
          { value: "15+", label: "events coordinated" }
        ],
        context: "Within Dior’s Global IT, two workstreams. On one side, a PIM whose rules had loosened over time, to the point where the data no longer matched reality. On the other, special orders (after-show, haute couture, made-to-order), which involve IT, merchandising and operations.",
        role: [
          "Rationalize the PIM governance and model so the data could be trusted again.",
          "Redefine the flow feeding the PIM, which made its move to SaaS possible.",
          "Map the special-order journey end to end, across IT, merchandising and operations.",
          "Lead, as Product Owner and technical lead, the Salesforce pre-order and order applications: backlog, specifications, test strategy, release.",
          "Train 3 junior IT staff and 15 business users."
        ],
        outcomes: [
          "Product data back under control, and a PIM ready for SaaS.",
          "4 order applications deployed internationally.",
          "3D assets added to the model for made-to-order (couture, exotic leathers)."
        ],
        tools: ["Akeneo", "Salesforce Commerce Cloud", "Salesforce Core", "MuleSoft", "Talend", "Algolia", "Adobe AEM"]
      },
      {
        id: "loreal",
        number: "04",
        brand: "L’Oréal",
        period: "2018 - 2020",
        position: "PIM Project Manager",
        category: "PIM · Multi-brand",
        backgroundWord: "L’Oréal",
        image: "assets/cases/loreal.jpg",
        logo: "assets/logos/loreal.svg",
        imageCaption: "Elnett Satin hairspray · L’Oréal Paris",
        shortTitle: "Rolling out L’Oréal France’s PIM across 50 brands",
        headline: "Deploying the PIM for France within a global program, and feeding some thirty retailers.",
        metrics: [
          { value: "50", label: "brands deployed, across 4 divisions", short: "brands deployed" },
          { value: "~30", label: "retailers fed" },
          { value: "30", label: "users trained" }
        ],
        context: "L’Oréal was rolling out a PIM worldwide. In France, it had to be adapted to 50 brands across 4 divisions, then used to send product content to retailers, each with its own requirements.",
        role: [
          "Gather the brands’ needs, measure the gaps with the global solution, and make the calls.",
          "Lead the configuration, then the syndication to some thirty retailers (GDSN, portals, files).",
          "Manage 3 consultants and run the steering committees."
        ],
        outcomes: [
          "50 brands and 4 divisions deployed.",
          "Product content sent to retailers from a single source.",
          "30 users trained."
        ],
        tools: ["Salsify", "OpenText", "GDSN", "Talend", "Power BI"]
      },
      {
        id: "zoulloo",
        number: "05",
        brand: "zoulloo",
        period: "2022 - 2024",
        position: "Co-founder",
        category: "Entrepreneurship",
        backgroundWord: "zoulloo",
        image: "assets/cases/zoulloo.jpg",
        logo: "assets/logos/zoulloo.png",
        shortTitle: "Co-founding and selling a marketplace for data freelancers",
        headline: "Co-founding a platform that connects companies with freelance experts in data and customer insight.",
        metrics: [
          { value: "€1M", label: "business volume" },
          { value: "€600k", label: "raised" },
          { value: "1,000+", label: "freelancers assessed" }
        ],
        context: "With zoulloo, I saw the other side: building a product, selling it and getting it adopted. That experience shapes how I support projects today.",
        role: [
          "Build the offer and the platform, from idea to launch.",
          "Lead the key integrations: HubSpot for customer relationships, Algolia for search.",
          "Set up talent recruitment and assessment: 1,000+ profiles assessed, 400+ accepted, 25 technical tests.",
          "Build the BI strategy (3 data models, 5 sources connected via API) and lead a development team of 6."
        ],
        outcomes: [
          "€1M in business volume and €600k raised.",
          "30+ clients, including LVMH and Danone, with an 80% repeat rate.",
          "A team of 7."
        ],
        tools: ["HubSpot", "Algolia", "Power BI", "Python", "Make", "GCP"]
      },
      {
        id: "bi-data",
        number: "06",
        brand: "BI & Big Data",
        period: "2013 - 2018",
        position: "BI & Big Data Consultant, then Project Manager",
        category: "Data · Analytics",
        backgroundWord: "Data",
        image: "assets/cases/bi-data.jpg",
        logos: [
          { src: "assets/logos/invivo.png", alt: "InVivo" },
          { src: "assets/logos/decathlon.svg", alt: "Decathlon" },
          { src: "assets/logos/sncf.svg", alt: "SNCF" },
          { src: "assets/logos/keyrus.png", alt: "Keyrus" }
        ],
        shortTitle: "Building decision-support tools for InVivo, Decathlon and SNCF",
        headline: "Five years building BI and Big Data tools for agriculture, retail and transport.",
        metrics: [
          { value: "5 years", label: "of BI and Big Data", short: "of BI and Big Data" },
          { value: "90M", label: "rows in the InVivo applications" },
          { value: "6", label: "major accounts, from agribusiness to transport" }
        ],
        context: "Before PIM, I was a BI and Big Data consultant, then project manager, at Ysance, Keyrus and Beasy, for InVivo, Soufflet, Decathlon, RueDuCommerce, SNCF and a major home appliance retailer.",
        role: [
          "BI project manager and Scrum Master for a major account.",
          "InVivo: QlikView applications for finance, marketing, executive management and HR, on 90 million rows (dual calendar, currencies), from specification to maintenance.",
          "Major home appliance retailer: Big Data project on a Hadoop cluster (Hive, HBase, Impala, Elasticsearch) and dashboards."
        ],
        outcomes: [
          "A dual perspective I still rely on: I speak the business language, and I understand what happens under the hood."
        ],
        tools: ["QlikView", "Qlik Sense", "TM1", "DataStage", "Hadoop", "Elasticsearch"]
      },
      {
        id: "ia",
        number: "07",
        brand: "AI & automation",
        period: "Today",
        position: "On assignments and personal projects",
        category: "AI · Automation",
        backgroundWord: "AI",
        image: "assets/cases/ia.jpg",
        shortTitle: "Putting AI to work for product data and everyday tasks",
        headline: "Agents and automations that I design and use, on assignments and for my own business.",
        metrics: [
          { value: "6", label: "tools connected to Claude via MCP", short: "tools connected via MCP" },
          { value: "3", label: "tools built with Claude Code" }
        ],
        context: "AI is part of how I work. On assignments, it helps check and enrich product data. For my own business, I build my own agents and automations.",
        role: [
          "At Louis Vuitton: consistency checks on fine jewelry data with Claude, update guides with ready-to-use prompts for the business, scoping of automated product copy enrichment, review of AI features with the Akeneo team.",
          "Self-hosted agents: a Raspberry Pi 5 running Hermes on Docker, a multi-agent assistant driven from Telegram (scheduled tasks, reminders, career tracking), with nightly backups and safeguards.",
          "AI-driven home automation: Home Assistant, Matter, Zigbee2MQTT, MQTT; Claude Code runs the setup, with documentation shared between agents in Notion.",
          "Web automation: a freelance profile matching tool (Notion API and Playwright), automated LinkedIn updates.",
          "Connected assistants: Claude linked via MCP to Notion, HubSpot, Gmail, Google Calendar, Canva and Google Drive for prospecting, CRM and document production."
        ],
        outcomes: [
          "Hands-on AI practice that I can scope and explain to business teams.",
          "This website, built with Claude Code."
        ],
        tools: ["Claude Code", "MCP", "Playwright", "Docker", "Home Assistant", "Telegram"]
      }
    ],
    approach: {
      badge: "Approach",
      title: "Between the business and IT, I build the bridge.",
      lead: "A PIM (the system of record for product information) or a DAM (the same for visuals) doesn’t succeed because of the tool, but because of the decisions made before building it. My role: step back, ask the right questions, and move marketing, operations, IT and vendors forward together.",
      principles: [
        {
          num: "01",
          title: "Scope before you build",
          text: "I take the time to understand the business, its products and its constraints. Solid scoping costs less than a rebuild."
        },
        {
          num: "02",
          title: "Speak everyone’s language",
          text: "I translate business needs for IT, and technical constraints into clear choices for the business."
        },
        {
          num: "03",
          title: "Decide, then drive adoption",
          text: "Roles, committees, training: a successful project is one the teams actually use."
        }
      ]
    },
    about: {
      badge: "About",
      title: "Fabien Chung",
      paragraphs: [
        "As a PIM and DAM Product Owner, I have spent more than 8 years helping luxury and beauty houses with their product data: Louis Vuitton, Christian Dior Couture, L’Oréal. I also set up HubSpot CRMs, as at DBM.",
        "My career started on the technical side, in BI and data, then moved to the business side. I understand what store and marketing teams go through, and what it means for IT.",
        "I also co-founded zoulloo, a marketplace for data freelancers. I know what it takes to build a product, sell it and get it adopted.",
        "I work with AI every day: data consistency checks with Claude on assignments, self-hosted agents and automation tools built with Claude Code."
      ],
      stats: [
        { value: "12+", label: "years of experience, 8 in product data" },
        { value: "3", label: "luxury and beauty houses" },
        { value: "50", label: "brands deployed" },
        { value: "FR · EN", label: "native French, C1 English" }
      ],
      toolsTitle: "Tools I use",
      tools: ["Akeneo", "Salsify", "Adobe AEM", "Salesforce", "Algolia", "MuleSoft", "HubSpot", "Power BI", "SQL", "Python", "Qlik", "GDSN", "Claude Code", "Jira"]
    },
    contact: {
      badge: "Contact",
      title: "Let’s talk about your project.",
      desc: "Open to freelance missions and long-term roles. Based in Marseille, regularly in Paris.",
      emailBtn: "Email me",
      linkedinBtn: "LinkedIn",
      copyBtn: "Copy address",
      toast: "Email address copied"
    },
    footer: {
      place: "Marseille · Paris"
    }
  }
};
