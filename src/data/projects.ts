export interface Project {
    name: string;
    description: string;
    url: string;
    categories: string[];
    image: string | null;
}

export const projects: Project[] = [
    {
        name: "Pokémon Lite — National Pokédex",
        description: "A web-based National Pokédex.",
        url: "https://supremeking23.github.io/pokemon-lite-js/",
        categories: ["Pet Project", "Frontend"],
        image: null,
    },
    {
        name: "Solar System View V2",
        description: "An educational solar-system site featuring the planets and the Sun.",
        url: "https://supremeking23.github.io/solar-system-view-v2/",
        categories: ["Pet Project", "Frontend"],
        image: null,
    },
];
