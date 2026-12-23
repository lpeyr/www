import type { ImageMetadata } from 'astro';
import { siaUrl } from './portfolio';
import adhesionScreen1 from '../assets/adhesion/screen1.png';
import adhesionScreen2 from '../assets/adhesion/screen2.png';
import adhesionScreen3 from '../assets/adhesion/screen3.png';
import adhesionScreen4 from '../assets/adhesion/screen4.png';
import p2iScreen1 from '../assets/p2i/p2i.jpg';
import p2iApp1 from '../assets/p2i/1.png';
import p2iApp2 from '../assets/p2i/2.png';
import it9 from '../assets/opensource/it9.png';
import cp from '../assets/opensource/cp.png';
import synapsy from '../assets/synapsy/banner2.png';
import gavilya1 from '../assets/gavilya/3.png';
import gavilya2 from '../assets/gavilya/screenshot3.png';
import gavilya3 from '../assets/gavilya/screenshot10.png';

export const categories = ['Associatif', 'Académique', 'Open source'] as const;

export interface ProjectImage {
    src: ImageMetadata;
    alt: string;
    caption?: string;
}

export interface Project {
    slug: string;
    title: string;
    shortTitle?: string;
    category: (typeof categories)[number];
    featured?: boolean;
    summary: string;
    startDate?: string;
    endDate?: string;
    technologies?: string[];
    images?: ProjectImage[];
    sections?: { title: string; content: string | string[] }[];
    links?: { label: string; href: string }[];
}

export const projects: Project[] = [
    {
        slug: 'insa-shop',
        title: 'INSA Shop',
        category: 'Associatif',
        featured: true,
        summary: 'Une plateforme e-commerce sur mesure qui fédère les boutiques en ligne des 7 INSA de France.',
        startDate: '2025',
        technologies: [
            'Next.js',
            'TypeScript',
            'PostgreSQL',
            'Kysely',
            'Redis',
            'RustFS',
            'BetterAuth',
            'Docker',
            'Portainer',
        ],
        links: [
            { label: 'Code sur GitLab', href: 'https://gitlab.com/sia-insa-lyon/BdEINSALyon/insashop/' },
            { label: 'insashop.fr', href: 'https://insashop.fr' },
            { label: 'Site du SIA', href: siaUrl },
        ],
        sections: [
            {
                title: 'Contexte',
                content:
                    'Centraliser les ventes à l’échelle nationale et simplifier la gestion pour les équipes INSA Shop afin de remplacer une solution existante (PrestaShop) devenue trop onéreuse.',
            },
            {
                title: 'Mon rôle',
                content: [
                    'Coordination technique et conception de l’architecture.',
                    'Développement de l’API et des services conteneurisés.',
                    'Accompagnement des équipes INSA Shop pour la mise en place de leurs boutiques et la formation à l’utilisation de la plateforme.',
                    'Formation interne au SIA pour la maintenance et l’évolution de la plateforme.',
                ],
            },
            {
                title: 'Réalisations',
                content: [
                    'Système de paiement fédérant les comptes HelloAsso Checkout des 7 établissements, pour réduire les frais de transaction.',
                    'API métier (Kysely, PostgreSQL) gérant commandes, catalogue et logistique, avec une livraison propre à chaque boutique via l’API Boxtal.',
                    'Authentification et gestion des rôles avec BetterAuth.',
                    'Stockage des médias compatible S3 (RustFS), services conteneurisés avec Docker et déployés via Portainer.',
                ],
            },
        ],
    },
    {
        slug: 'adhesion',
        title: 'Adhésion, carte VA et WEI en ligne',
        shortTitle: 'Adhésion',
        category: 'Associatif',
        featured: true,
        summary: 'L’adhésion à la Vie Associative et l’inscription au Week-End d’Intégration, entièrement en ligne.',
        startDate: '2024',
        technologies: ['Next.js', 'Angular', 'Django REST Framework', 'Keycloak', 'Up2Pay'],
        images: [
            {
                src: adhesionScreen1,
                alt: 'Espace personnel mobile du site Adhésion, avec les informations de compte et l’accès à l’adhésion.',
                caption: 'Espace personnel et avantages de la Vie Associative.',
            },
            {
                src: adhesionScreen2,
                alt: 'Page mobile présentant la carte VAdhésion et l’offre d’adhésion à la Vie Associative.',
                caption: 'Choix de l’adhésion à la Vie Associative.',
            },
            {
                src: adhesionScreen3,
                alt: 'Présentation de l’interface Adhésion sur trois écrans de téléphone.',
                caption: 'Vue d’ensemble de l’expérience mobile.',
            },
            {
                src: adhesionScreen4,
                alt: 'Page d’accueil mobile du site Adhésion présentant la Vie Associative de l’INSA Lyon.',
                caption: 'Page d’accueil du site Adhésion.',
            },
        ],
        links: [
            { label: 'Code sur GitLab', href: 'https://gitlab.com/sia-insa-lyon/BdEINSALyon/Adhesion/' },
            { label: 'adhesion.asso-insa-lyon.fr', href: 'https://adhesion.asso-insa-lyon.fr' },
            { label: 'Site du SIA', href: siaUrl },
        ],
        sections: [
            {
                title: 'Contexte',
                content:
                    'Plus de 3 000 adhérents et 400 primo-entrants concernés. Le site Adhésion permet de gérer l’adhésion à la Vie Associative et l’inscription au Week-End d’Intégration (WEI) en ligne.',
            },
            {
                title: 'Réalisations',
                content: [
                    "Reprise d'une architecture multi-dépôts : site public Next.js, administration Angular, API Django REST.",
                    'Authentification Keycloak et paiement en ligne via Up2Pay (Crédit Agricole).',
                    'File d’attente et gestion des désistements.',
                    'Application PWA de vérification des adhésions en temps réel.',
                ],
            },
        ],
    },
    {
        slug: 'p2i',
        title: 'Semelles connectées, projet P2I',
        shortTitle: 'Semelles connectées',
        category: 'Académique',
        featured: true,
        summary: 'Une solution de suivi de la marche : semelles instrumentées, base de données et application web.',
        startDate: 'Mars 2026',
        endDate: 'Juin 2026',
        technologies: ['Next.js', 'MariaDB', 'Docker Compose', 'Arduino', 'LoRa'],
        images: [
            {
                src: p2iScreen1,
                alt: 'Présentation du boitier électronique.',
                caption: 'Boîtier électronique contenant les capteurs et la carte LoRa.',
            },
            {
                src: p2iApp1,
                alt: 'Capture d’écran de l’application web affichant les résultats de l’analyse.',
                caption: 'Visualisation 3D de la marche.',
            },
            {
                src: p2iApp2,
                alt: 'Capture d’écran de l’application web affichant les données de marche.',
                caption: 'Application web pour visualiser les données de marche.',
            },
        ],
        links: [
            { label: 'GitHub', href: 'https://github.com/lpeyr/p2i/' },
            { label: 'Rapport du projet', href: 'https://github.com/lpeyr/p2i/raw/refs/heads/main/presentation.pptx' },
        ],
        sections: [
            {
                title: 'Contexte',
                content:
                    'Projet de 2e année du département FIMI de l’INSA Lyon, dans le cadre du module Projet d’Innovation et d’Ingénierie (P2I).',
            },
            {
                title: 'Objectifs',
                content: [
                    'Collecter des données de marche.',
                    'Les analyser pour détecter des anomalies ou suivre la santé.',
                    'Les visualiser dans une interface web.',
                    'Communiquer en LoRa tout en gardant une acquisition de qualité.',
                    'Pouvoir ajouter des capteurs ou des fonctionnalités.',
                ],
            },
            {
                title: 'Composants',
                content: [
                    'Application web Next.js, base MariaDB.',
                    'Programmes Arduino (capteurs, IMU, GPS, LoRa).',
                    'Scripts d’installation.',
                    'Boîtier électronique avec capteurs et carte LoRa.',
                    'Machine Learning pour l’analyse des données de marche.',
                ],
            },
            { title: 'Licence', content: 'MIT' },
        ],
    },
    {
        slug: 'isn',
        title: 'NutriTrack, projet ISN',
        shortTitle: 'Logiciel de gestion nutrionnelle',
        category: 'Académique',
        featured: true,
        summary:
            'Une application Tkinter pour gérer les repas et les régimes alimentaires, avec génération de menus et calcul des apports nutritionnels.',
        startDate: 'Avril 2026',
        endDate: 'Juin 2026',
        technologies: ['Tkinter', 'Python', 'Sérialisation JSON'],
        sections: [
            {
                title: 'Contexte',
                content:
                    'Projet de 2e année du département FIMI de l’INSA Lyon, dans le cadre du module Informatique Sociétés Numériques (ISN). Mise en application des connaissances en programmation Python et Tkinter, ainsi que des notions de programmation orientée objet.',
            },
            {
                title: 'Objectifs',
                content: [
                    'Gérer les repas et les régimes alimentaires.',
                    'Calculer les apports nutritionnels.',
                    'Générer des menus équilibrés.',
                    'Pouvoir ajouter des aliments ou des recettes.',
                ],
            },
            {
                title: 'Composants',
                content:
                    "Application Tkinter, base de données sous fichier JSON, développement d'un système de sérialisation.",
            },
        ],
    },
    {
        slug: 'perso',
        title: 'Mes premières applications Windows',
        category: 'Open source',
        summary:
            'C’est avec elles que j’ai commencé à programmer. Je les ai développées principalement en VB.NET avec Windows Forms et en C# avec WPF.',
        startDate: '2017',
        images: [
            {
                src: it9,
                alt: 'Capture d’écran de l’application InternetTest.',
                caption: 'InternetTest : Suite d’outils de test internet / web (800+ stars)',
            },
            {
                src: cp,
                alt: 'Capture d’écran de l’application ColorPicker.',
                caption: 'ColorPicker : Logiciel de manipulation de couleurs',
            },
        ],
        sections: [
            {
                title: 'Réalisations',
                content: [
                    'ColorPicker : Logiciel de manipulation de couleurs',
                    "InternetTest : Suite d'outils de test internet / web (800+ stars)",
                    'Passliss : Générateur de mots passe',
                    'PermaTop : Utilitaire pour garder les fenêtres au premier plan',
                    'Qrix : Générateur de code barres et de QR codes',
                ],
            },
        ],
        technologies: ['VB.NET', 'Windows Forms', 'C#', 'WPF', '.NET'],
        links: [{ label: 'Voir sur GitHub', href: 'https://github.com/Leo-Corporation' }],
    },
    {
        slug: 'ai',
        title: 'Synapsy Write',
        category: 'Open source',
        summary: "Générateur de document propulsé par l'IA Générative.",
        startDate: '2023',
        endDate: '2024',
        images: [
            {
                src: synapsy,
                alt: "Capture d'écran de l'application Synapsy Write.",
                caption: "Synapsy Write : Générateur de document propulsé par l'IA Générative",
            },
        ],
        sections: [
            {
                title: 'Contexte',
                content:
                    "Synapsy Write est un projet open source qui vise à fournir une plateforme de génération de documents assistée par l'intelligence artificielle. Il utilise des modèles de langage avancés pour aider les utilisateurs à créer du contenu écrit de manière efficace et créative. Cette application a été développée en 2023, au début de la popularisation des LLMs. L'objectifs était d'étendre leur capacité en permettant de générer des documents suivants un plan défini par l'utilisateur, avec des sections et des sous-sections.",
            },
            {
                title: 'Actuellement',
                content:
                    "Avec l'émergence des capacités agentiques des LLMs, et par manque de temps pour maintenir le projet, j'ai décidé d'archiver ce projet. Cependant, le code source reste disponible sur GitHub pour ceux qui souhaitent l'explorer ou le reprendre. Disclaimer : Il s'agissait d'une de mes premières applications web, et le code n'est pas représentatif de mes compétences actuelles.",
            },
        ],
        technologies: ['Next.js', 'OpenAI API', 'Claude API', 'Mistral API'],
        links: [{ label: 'Voir sur GitHub', href: 'https://github.com/synapsy-ai/write' }],
    },
    {
        slug: 'gavilya',
        title: 'Gavilya',
        category: 'Open source',
        summary: 'Lanceur unifié de jeux vidéo pour Windows, qui réunit les jeux Steam, UWP et Win32.',
        startDate: '2020',
        endDate: '2025',
        images: [
            {
                src: gavilya1,
                alt: "Capture d'écran de l'application Gavilya.",
                caption: "Page d'accueil de Gavilya",
            },
            {
                src: gavilya2,
                alt: "Capture d'écran de la page de jeu de Gavilya, avec la jaquette, la description et les informations du jeu.",
                caption: 'Page de jeu de Gavilya, avec la jaquette, la description et les informations du jeu.',
            },
            {
                src: gavilya3,
                alt: 'Gavilya supporte les thèmes personnalisés.',
                caption: 'Gavilya supporte les thèmes personnalisés',
            },
        ],
        sections: [
            {
                title: 'Contexte',
                content:
                    "Gavilya est un lanceur unifié de jeux vidéo pour Windows, conçu pour simplifier la gestion d'une bibliothèque dispersée entre plusieurs sources. Qu'ils viennent de Steam, de la plateforme UWP (Xbox/Microsoft Store) ou qu'il s'agisse d'applications Win32 classiques, les jeux sont réunis dans une interface unique, organisée et personnalisable.",
            },
            {
                title: 'Fonctionnalités',
                content: [
                    'Intégration des jeux Steam, UWP et Win32, pour les ajouter et les lancer depuis un seul endroit, quelle que soit leur origine.',
                    'Récupération des jaquettes, des dates de sortie et des descriptions grâce à la base de données RAWG.io.',
                    "Profils multiples, qui permettent de passer d'une sélection de jeux à une autre sans réorganiser sa bibliothèque.",
                    "Thèmes pour adapter l'apparence du lanceur à ses goûts.",
                    "Étiquettes personnalisées, par exemple par genre ou style de jeu, pour s'y retrouver plus rapidement.",
                    'Plusieurs vues : jeux récents, liste complète ou regroupement par étiquettes.',
                    'Recherche par mot-clé ou nom partiel, pratique dans une grande bibliothèque.',
                    'Statistiques de jeu, avec le temps passé sur chaque titre et la mise en avant des jeux les plus joués.',
                ],
            },
            {
                title: 'Architecture',
                content:
                    "L'application est développée en C# avec .NET 8 et WPF, en suivant le patron d'architecture MVVM (Model-View-ViewModel), qui sépare l'interface de la logique de l'application et facilite la maintenance du code.",
            },
        ],
        technologies: ['C#', '.NET', 'WPF', 'MVVM', 'API REST de RAWG.io', 'PowerShell'],
        links: [
            { label: 'Voir le site de Gavilya', href: 'https://gavilya.leocorporation.dev' },
            { label: 'Voir sur GitHub', href: 'https://github.com/Leo-Corporation/Gavilya' },
        ],
    },
    {
        slug: 'portfolio',
        title: 'Portfolio',
        category: 'Open source',
        summary: "Mon site personnel, développé avec l'aide d'un agent de code et hébergé sur GitHub Pages.",
        startDate: 'décembre 2026',
        sections: [
            {
                title: 'Contexte',
                content:
                    "J'ai réalisé ce portfolio pour présenter mon parcours, mes expériences et mes projets au même endroit, notamment dans le cadre de ma recherche de stage pour l'été 2027. Je voulais un site sobre et simple, où le contenu passe avant les effets visuels.",
            },
            {
                title: 'Développement assisté par IA',
                content:
                    "Le code a été généré avec GPT 6.2 Astra, à l'aide de JetBrains Air, l'environnement agentique intégré à IntelliJ. J'ai ensuite relu le résultat et refactorisé certains points, afin de comprendre ce qui avait été produit et de l'ajuster à mes attentes.",
            },
            {
                title: 'Choix de conception',
                content: [
                    'Un site statique, simple à héberger et rapide à charger.',
                    "Une mise en page sobre, avec le bleu comme couleur d'accent.",
                    'Un contenu séparé des composants, pour pouvoir ajouter un projet sans toucher à la mise en page.',
                ],
            },
            {
                title: "Ce que j'en retiens",
                content:
                    "Ce projet m'a permis d'acquérir une bonne expérience des outils de code agentiques intégrés à l'IDE. Il m'a aussi montré l'importance de formuler des consignes précises et de relire attentivement le code généré avant de l'adopter.",
            },
        ],
        technologies: ['Astro', 'TypeScript', 'GitHub Pages', 'JetBrains Air', 'GPT 6.2 Astra'],
        links: [{ label: 'Voir sur GitHub', href: 'https://github.com/lpeyr/www' }],
    },
];
