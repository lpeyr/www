# Portfolio

Site portfolio personnel réalisé avec [Astro](https://astro.build/). Il présente mon parcours, mes compétences et une sélection de projets académiques, associatifs et open source. Les pages projet sont générées à partir des données TypeScript dans `src/data/projects.ts`.

## Projets présentés

- **INSA Shop** : plateforme e-commerce fédérant les boutiques en ligne des 7 INSA.
- **Adhésion** : adhésion à la Vie Associative et inscription au Week-End d’Intégration en ligne. Le projet comprend un site public Next.js, une administration Angular, une API Django REST, Keycloak, le paiement Up2Pay et une application PWA de vérification des adhésions. Les captures d’écran sont dans `src/assets/adhesion/` et affichées dans la fiche projet.
- **Semelles connectées (P2I)** : suivi de la marche avec des semelles instrumentées et une application web.
- **NutriTrack (ISN)** : gestion des repas et des apports nutritionnels.
- **Applications Windows** et **Synapsy Write** : projets open source personnels.

## Stack et organisation

- Astro et TypeScript, avec génération statique des pages projet depuis `src/pages/projets/[slug].astro`.
- `src/data/` contient les informations du portfolio, des projets, des compétences et du parcours.
- `src/components/` regroupe les composants de page, dont la galerie d’images projet.
- `src/assets/` contient les images importées et optimisées par Astro ; `public/` contient les fichiers servis tels quels.
- `src/styles/site.css` contient les styles du site.

## Développement

Prérequis : Node.js `>=22.23.4`.

```sh
npm install
npm run dev -- --background
```

Le site de développement est disponible sur `http://localhost:4321`. Le serveur démarré en arrière-plan se gère avec les commandes Astro suivantes :

```sh
astro dev status
astro dev logs
astro dev stop
```

Autres commandes :

| Commande                  | Action                                             |
| ------------------------- | -------------------------------------------------- |
| `npm run build`           | Génère le site de production dans `dist/`.         |
| `npm run preview`         | Prévisualise le build localement.                  |
| `npm run astro -- --help` | Affiche l’aide de la CLI Astro.                    |
| `npm run format`          | Formate les fichiers du projet avec Prettier.      |
| `npm run format:check`    | Vérifie leur formatage sans modifier les fichiers. |

## Déploiement GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et déploie automatiquement le site à chaque push sur `main`. Le site est publié à l’adresse `https://lpeyr.github.io/www/`. Le déploiement peut aussi être lancé manuellement depuis l’onglet **Actions** du dépôt.

Dans les paramètres GitHub du dépôt, sélectionner **Settings → Pages → Build and deployment → GitHub Actions** comme source de publication. La configuration Astro applique `/www` uniquement pendant le build GitHub Actions ; le serveur local continue de servir le site à la racine.

## Ajouter des images à une fiche projet

1. Place les fichiers PNG, JPEG ou WebP dans `src/assets/`, idéalement dans un sous-dossier portant le slug du projet (par exemple `src/assets/adhesion/`).
2. Importe chaque image dans `src/data/projects.ts`.
3. Ajoute une propriété `images` au projet avec un texte alternatif descriptif et, si utile, une légende :

    ```ts
    images: [
        {
            src: capture,
            alt: 'Description du contenu visible sur la capture',
            caption: 'Contexte de la capture',
        },
    ],
    ```

Les images apparaissent dans l’ordre du tableau, après le résumé du projet. Un clic ouvre l’image originale. Le texte alternatif est utilisé par les lecteurs d’écran ; la légende est facultative. Sans propriété `images` (ou avec un tableau vide), la galerie est masquée.

## Documentation

- [Documentation Astro](https://docs.astro.build/)
- [Composants Astro](https://docs.astro.build/en/basics/astro-components/)
- [Images et ressources Astro](https://docs.astro.build/en/guides/images/)
- [Styles dans Astro](https://docs.astro.build/en/guides/styling/)
