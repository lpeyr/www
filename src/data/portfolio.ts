import { getCopyrightNotice } from './utils';

export const identity = {
    name: 'Léo Peyronnet',
    initials: 'LP',
    subtitle: 'Étudiant ingénieur en informatique à l’INSA Lyon',
    intro: 'Développeur polyvalent, je conçois des applications web et Windows utiles à ceux qui s’en servent.',
    availability: 'À la recherche d’un stage de 2 à 3 mois à partir de juin 2027.',
    get copyright() {
        return getCopyrightNotice(this.name);
    },
};

export const navigation = [
    { label: 'Accueil', href: '/' },
    { label: 'Projets', href: '/projets' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Contact', href: '/contact' },
];

export const siaUrl = 'https://sia.asso-insa-lyon.fr';

export const contactIntro = 'Vous proposez un stage à partir de juin 2027 ou voulez parler d’un projet ? Écrivez-moi.';
const email = 'leo.peyronnet@insa-lyon.fr';
export const contacts = [
    { label: 'E-mail', value: email, href: `mailto:${email}` },
    { label: 'LinkedIn', value: 'linkedin.com/in/lpeyr', href: 'https://www.linkedin.com/in/lpeyr' },
    { label: 'GitHub', value: 'github.com/lpeyr', href: 'https://github.com/lpeyr' },
    { label: 'GitLab', value: 'gitlab.com/lpeyr', href: 'https://gitlab.com/lpeyr' },
];

export const about = {
    intro: "Actuellement en 3e année au département Informatique de l'INSA Lyon, je suis passionné par l'informatique, le développement logiciel et l'innovation. Je m'intéresse particulièrement à la conception d'applications modernes, à l'architecture logicielle et aux infrastructures techniques.",
    sections: [
        {
            title: 'Ma formation',
            paragraphs: [
                "Après un baccalauréat général (mention Très bien avec félicitations du jury, spécialités mathématiques et physique-chimie, option mathématiques expertes, NSI en première), j'ai intégré l'INSA Lyon en 2024 pour un diplôme d'ingénieur, prévu en 2029.",
                "Pendant mes deux années de premier cycle (FIMI), j'ai beaucoup programmé en Python, en complément d'une formation scientifique. Au département Informatique (IF), j'apprends désormais le C et le C++, la programmation orientée objet, et j'utilise aussi Matlab et Python. Cette formation me donne des bases solides que je mets en pratique dans mes projets.",
                "J'ai appris à programmer en autodidacte. Mes premières applications étaient des logiciels Windows, en VB.NET avec Windows Forms puis en C# avec WPF.",
            ],
        },
        {
            title: 'Mes expériences',
            paragraphs: [
                "J'ai rejoint le Service Informatique Associatif du BdE INSA Lyon en octobre 2024 comme développeur, puis mainteneur. Depuis mars 2026, j'en suis le responsable IT : j'encadre une équipe d'une quinzaine de personnes, j'administre l'infrastructure Docker et je pilote des projets utilisés par la vie associative du campus, comme INSA Shop et l'adhésion en ligne, qui concerne plus de 3 000 adhérents.",
                "À l'été 2025, j'ai effectué un stage ouvrier chez SNCF Voyageurs, au Technicentre Industriel de Vénissieux. Mon rapport a reçu le Prix du Meilleur Rapport de Stage, parmi les 9 meilleurs sur 613.",
            ],
        },
        {
            title: 'Mes compétences',
            paragraphs: [
                "Je développe principalement en TypeScript, Python et C#, avec Next.js, React, Angular et Django REST Framework. Côté données et infrastructure, je travaille avec PostgreSQL, Docker, Portainer et Linux, et je m'occupe aussi de l'authentification (Keycloak, BetterAuth). Je parle anglais (C1) et espagnol (B2).",
            ],
        },
        {
            title: 'Ce que je recherche',
            paragraphs: [
                'Un stage de 2 à 3 mois à partir de juin 2027, en développement, infrastructure ou intelligence artificielle.',
            ],
        },
    ],
};
