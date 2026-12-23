export interface Skill {
    name: string;
    icon?: string;
}

export const skillGroups: Record<string, Skill[]> = {
    Langages: [
        { name: 'TypeScript', icon: 'typescript.svg' },
        { name: 'JavaScript', icon: 'javascript.svg' },
        { name: 'Python', icon: 'python.svg' },
        { name: 'C', icon: 'c.svg' },
        { name: 'C++', icon: 'cpp.svg' },
        { name: 'C#', icon: 'cs.svg' },
        { name: 'VB.NET', icon: 'visualbasic.svg' },
        { name: 'HTML', icon: 'html.svg' },
        { name: 'CSS', icon: 'css.svg' },
        { name: 'XAML' },
    ],
    Frameworks: [
        { name: 'Next.js', icon: 'nextjs.svg' },
        { name: 'React', icon: 'react.svg' },
        { name: 'Angular', icon: 'angular.svg' },
        { name: 'Django REST Framework', icon: 'djangorest.svg' },
        { name: 'Node.js', icon: 'nodejs.svg' },
        { name: '.NET', icon: 'dotnet.svg' },
        { name: 'WPF' },
        { name: 'Windows Forms' },
        { name: 'Tailwind CSS', icon: 'tailwindcss.svg' },
    ],
    Données: [
        { name: 'PostgreSQL', icon: 'postgresql.svg' },
        { name: 'Oracle', icon: 'oracle.svg' },
        { name: 'Kysely' },
        { name: 'Redis', icon: 'redis.svg' },
        { name: 'Supabase', icon: 'supabase.svg' },
    ],
    Infrastructure: [
        { name: 'Docker', icon: 'docker.svg' },
        { name: 'Portainer', icon: 'portainer.svg' },
        { name: 'Linux', icon: 'linux.svg' },
        { name: 'Nix', icon: 'nix.svg' },
        { name: 'GitHub Actions', icon: 'githubactions.svg' },
        { name: 'Netlify', icon: 'netlify.svg' },
    ],
    'Authentification et IA': [
        { name: 'Keycloak' },
        { name: 'Microsoft Entra' },
        { name: 'BetterAuth' },
        { name: 'MCP' },
        { name: 'ACP' },
    ],
    Outils: [
        { name: 'Git', icon: 'git.svg' },
        { name: 'GitHub', icon: 'github.svg' },
        { name: 'GitLab', icon: 'gitlab.svg' },
        { name: 'Visual Studio', icon: 'visualstudio.svg' },
        { name: 'VS Code', icon: 'vscode.svg' },
        { name: 'IntelliJ IDEA', icon: 'idea.svg' },
        { name: 'Figma', icon: 'figma.svg' },
        { name: 'Notion', icon: 'notion.svg' },
    ],
};

export const knowledge = {
    Concepts:
        'Architecture logicielle, API REST, authentification et rôles, paiement en ligne, conteneurisation, stockage S3, modélisation des données, tests unitaires et d’intégration, CI/CD',
    Langues: 'Anglais (C1), espagnol (B2)',
};
