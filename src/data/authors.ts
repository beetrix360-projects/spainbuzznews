export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social: { label: string; href: string }[];
};

export const authors: Author[] = [
  {
    slug: "admin",
    name: "Redacción SpainBuzzToday",
    role: "Editor general",
    bio: "Equipo de redacción que cubre la actualidad nacional e internacional con rigor, contexto y mirada periodística.",
    avatar: "/assets/avatar/06e347a47cd99734df8d8014ecec8091dc5ddcebadfbe512629c20415af4a30a-1.png",
    social: [
      { label: "Facebook", href: "https://www.facebook.com/rstheme/" },
      { label: "X", href: "https://twitter.com/theme_rs" },
      { label: "LinkedIn", href: "https://www.linkedin.com/" },
    ],
  },
  {
    slug: "eyamin",
    name: "Eyamin",
    role: "Redactor de actualidad",
    bio: "Periodista especializado en política internacional, sociedad y cultura contemporánea.",
    avatar: "/assets/avatar/06e347a47cd99734df8d8014ecec8091dc5ddcebadfbe512629c20415af4a30a-2.png",
    social: [
      { label: "Facebook", href: "https://www.facebook.com/rstheme/" },
      { label: "X", href: "https://twitter.com/theme_rs" },
    ],
  },
];

export const authorBySlug = new Map(authors.map((author) => [author.slug, author]));

export function getAuthor(slug: string): Author {
  return authorBySlug.get(slug) ?? authors[0];
}
