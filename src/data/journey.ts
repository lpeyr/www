import { siaUrl } from './portfolio';

export interface JourneyEntry {
    title: string;
    place?: string;
    period?: string;
    url?: string;
    details: string[];
}

const service = 'BdE INSA Lyon, Service Informatique Associatif';

export const experience: JourneyEntry[] = [
    {
        title: 'Responsable IT',
        place: service,
        url: siaUrl,
        period: 'Mars 2026 – présent',
        details: [
            'Gestion d’une équipe d’une quinzaine de personnes.',
            'Administration d’une infrastructure Docker / Portainer hébergeant des services associatifs.',
            'Pilotage de projets techniques pour le BdE et la Vie Associative.',
            'Gestion du parc informatique de la Maison des Étudiants.',
        ],
    },
    {
        title: 'Stage ouvrier',
        place: 'SNCF Voyageurs, Technicentre Industriel de Vénissieux',
        period: 'Juillet – août 2025',
        details: [
            'Assistance en atelier.',
            'Rédaction de modes opératoires pour les accessoires moteurs (équipes Méthodes et Bobinage RP).',
        ],
    },
    {
        title: 'Développeur puis mainteneur',
        place: service,
        url: siaUrl,
        period: 'Octobre 2024 – février 2026',
        details: [
            'Développement et maintenance d’applications avec Node.js, React, Next.js, Angular et Django.',
            'Revue de Merge Requests.',
            'Formation des nouveaux membres.',
        ],
    },
    {
        title: 'Stage d’observation',
        place: 'IVA Insulations, Meyzieu',
        period: 'Février 2020',
        details: [
            'Découverte de la chimie industrielle sur un site Seveso seuil haut.',
            'Rédaction de procédures et de macros VBA.',
        ],
    },
];

export const education: JourneyEntry[] = [
    {
        title: 'Département Informatique / Computer Science',
        place: 'INSA Lyon, Villeurbanne',
        period: '2026 – 2029',
        details: ['Actuellement en 3e année (Bac+3).', 'Diplôme d’ingénieur en informatique prévu en 2029.'],
    },
    {
        title: 'Formation Initiale aux Métiers d’Ingénieur (FIMI)',
        place: 'INSA Lyon, Villeurbanne',
        period: '2024 – 2026',
        details: [
            'Niveau : top 10 % de la promotion.',
            'Prix du Meilleur Rapport de Stage de l’été 2025 : parmi les 9 meilleurs sur 613.',
        ],
    },
    {
        title: 'Baccalauréat Général, mention Très bien avec Félicitations du Jury',
        place: 'Lycée Frédéric Faÿs, Villeurbanne',
        period: '2022 – 2024',
        details: [
            'Spécialités Mathématiques et Physique-chimie, option Mathématiques Expertes.',
            'Spécialité NSI en première.',
            'Lauréat Bourse au Mérite de la Région Auvergne-Rhône-Alpes.',
        ],
    },
];
