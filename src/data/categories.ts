export type Category = {
  slug: string;
  name: string;
  color: string;
  count: number;
  parent?: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "business",
    name: "Negocios",
    color: "#00b3eb",
    count: 11,
    description: "Economía, mercados y empresas que mueven la actualidad.",
  },
  {
    slug: "markets",
    name: "Mercados",
    color: "#009eed",
    count: 5,
    parent: "business",
    description: "Bolsas, divisas y comercio internacional.",
  },
  {
    slug: "fashion",
    name: "Moda",
    color: "#e20346",
    count: 5,
    description: "Tendencias, estilo y cultura urbana.",
  },
  {
    slug: "health",
    name: "Salud",
    color: "#a007d2",
    count: 17,
    description: "Bienestar, medicina y hábitos saludables.",
  },
  {
    slug: "lifestyle",
    name: "Estilo de vida",
    color: "#c8003b",
    count: 5,
    description: "Viajes, hogar, gastronomía y ocio.",
  },
  {
    slug: "showbiz",
    name: "Espectáculos",
    color: "#fc1616",
    count: 9,
    description: "Lanzamientos, conciertos y artistas.",
  },
  {
    slug: "politics",
    name: "Política",
    color: "#e45d0b",
    count: 11,
    description: "Gobierno, instituciones y debate público.",
  },
  {
    slug: "political-war",
    name: "Guerra política",
    color: "#fc1515",
    count: 4,
    parent: "politics",
    description: "Conflicto, poder y diplomacia.",
  },
  {
    slug: "science",
    name: "Ciencia",
    color: "#0795df",
    count: 5,
    description: "Investigación, tecnología y descubrimientos.",
  },
  {
    slug: "sports",
    name: "Deportes",
    color: "#f2b500",
    count: 12,
    description: "Fútbol, críquet, esquí y competición.",
  },
  {
    slug: "cricket",
    name: "Críquet",
    color: "#28a745",
    count: 5,
    parent: "sports",
    description: "Partidos, jugadores y torneos de críquet.",
  },
  {
    slug: "football",
    name: "Fútbol",
    color: "#0aa821",
    count: 5,
    parent: "sports",
    description: "Ligas, clubes y selecciones.",
  },
  {
    slug: "skiing",
    name: "Esquí",
    color: "#00b3eb",
    count: 5,
    parent: "sports",
    description: "Nieve, estaciones y competiciones de invierno.",
  },
  {
    slug: "world",
    name: "Mundo",
    color: "#0aa821",
    count: 14,
    description: "Noticias internacionales y sociedad global.",
  },
  {
    slug: "trending",
    name: "Tendencias",
    color: "#fc1515",
    count: 12,
    description: "Las noticias más leídas y comentadas del momento.",
  },
];

export const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));

export function getCategory(slug: string): Category {
  return categoryBySlug.get(slug) ?? categories[0];
}
