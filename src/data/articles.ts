import { getCategory } from "./categories";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level?: 2 | 3 }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string; wrap?: boolean };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryName: string;
  categoryColor: string;
  author: string;
  date: string;
  image: string;
  readMinutes: number;
  views: number;
  comments: number;
  tags: string[];
  body: ArticleBlock[];
  video?: string;
};

type Seed = readonly [
  slug: string,
  title: string,
  category: string,
  date: string,
  image: string,
  author: string,
];

const seeds: Seed[] = [
  ["a-preposterous-directiv-on-the-lawyers", "Una directiva absurda contra los abogados", "politics", "26 de diciembre de 2018", "2018/12/politics_3-1-720x570.jpg", "admin"],
  ["a-whole-lot-of-dhaka-swag-a-dash-of-warhol", "El estilo de Dáca y un toque de Warhol", "fashion", "10 de enero de 2019", "2019/01/1-2-720x570.jpg", "admin"],
  ["a-whole-lot-of-dhaka-swag-a-dash-of-warhol-2", "El estilo de Dáca y un toque de Warhol (II)", "business", "26 de diciembre de 2018", "2018/12/32.jpg", "admin"],
  ["aiquam-et-elit-eu-nunc-rhoncus-viverra-quis", "Aiquam et elit: una mirada al estilo de vida", "lifestyle", "10 de septiembre de 2019", "2019/09/34-760x475.jpg", "admin"],
  ["amid-government-shutdown", "En medio del cierre del Gobierno", "politics", "26 de diciembre de 2018", "2018/12/politics_5-1-760x475.jpg", "admin"],
  ["bairstow-snapped-up-at-cuction-cricket", "Bairstow fichado por el cricket de subasta", "football", "31 de diciembre de 2018", "2018/12/sports_9-1.jpg", "admin"],
  ["bangladesh-election-2018-specimen-book", "Las elecciones de Bangladés de 2018, en imágenes", "political-war", "18 de diciembre de 2018", "2018/12/35.jpg", "admin"],
  ["best-movies-of-2018-ranked", "Las mejores películas de 2018, clasificadas", "health", "26 de diciembre de 2018", "2018/12/health_9-1.jpg", "admin"],
  ["best-surprises-of-2018-music", "Las mejores sorpresas musicales de 2018", "showbiz", "26 de diciembre de 2018", "2018/12/music_9.jpg", "admin"],
  ["body-of-migrant-girl-returned", "Devuelven el cuerpo de una niña migrante", "world", "26 de diciembre de 2018", "2018/12/world_12.jpg", "admin"],
  ["bring-to-the-table-win-win-survival-strategies", "Estrategias de beneficio mutuo para el futuro", "science", "26 de diciembre de 2018", "2018/12/40.jpg", "admin"],
  ["can-travel-to-the-north-inter-faster", "Se puede viajar más rápido al norte", "world", "31 de diciembre de 2018", "2018/12/world_4-1.jpg", "admin"],
  ["china-auto-sales-slump-co-ntinues-in-april", "Las ventas de automóviles en China caen en abril", "markets", "26 de diciembre de 2018", "2018/12/45-720x570.jpg", "admin"],
  ["china-strikes-back-at-us-only-five-on-centuries", "China responde a Estados Unidos tras cinco siglos", "business", "31 de diciembre de 2018", "2018/12/20.jpg", "admin"],
  ["committee-to-meet-again-to-fix-deadline", "El comité se reúne de nuevo para fijar el plazo", "business", "31 de diciembre de 2018", "2018/12/23.jpg", "admin"],
  ["committee-to-meet-again-to-fix-deadline-2", "El comité se reúne de nuevo para fijar el plazo (II)", "markets", "26 de diciembre de 2018", "2018/12/44-760x475.jpg", "admin"],
  ["coxs-bazar-forests-into-grave-danger", "Los bosques de Cox's Bazar, en grave peligro", "politics", "26 de diciembre de 2018", "2018/12/politics_4-1.jpg", "admin"],
  ["croatia-court-puts-biggest-bankruptcy", "Un tribunal croata declara la mayor quiebra", "markets", "26 de diciembre de 2018", "2018/12/46-720x570.jpg", "admin"],
  ["curfew-imposed-after-mosques-attacked", "Toque de queda tras el ataque a mezquitas", "health", "26 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["dead-in-egypt-tourist-bus-bombing", "Muertos en Egipto por la explosión de un autobús turístico", "world", "31 de diciembre de 2018", "2018/12/world_6-1-720x570.jpg", "admin"],
  ["democratic-socialist-activism", "El activismo socialista democrático", "political-war", "26 de diciembre de 2018", "2018/12/politics_7.jpg", "admin"],
  ["dirty-politics-suffering", "La política sucia castiga a la ciudadanía", "political-war", "20 de diciembre de 2018", "2018/12/36.jpg", "admin"],
  ["does-exercise-make-you-eat-more", "¿El ejercicio hace que comas más?", "health", "26 de diciembre de 2018", "2018/12/health_13-1.jpg", "admin"],
  ["dubai-ruler-finally-wins-melbourne-cup", "El gobernante de Dubái gana por fin la Copa de Melbourne", "football", "31 de diciembre de 2018", "2018/12/sports_7.jpg", "admin"],
  ["ecstasy-unveils-exotic-eid-collection-2", "Ecstasy presenta una colección exótica para Eid", "lifestyle", "10 de septiembre de 2019", "2019/09/28-720x570.jpg", "admin"],
  ["fizz-headlines-strong-showing", "Fizz acapara titulares con fuerza", "health", "19 de diciembre de 2018", "2018/12/19.jpg", "admin"],
  ["from-paris-to-premier-league-performance", "De París al rendimiento de la Premier League", "sports", "31 de agosto de 2019", "2019/08/17-760x475.jpg", "admin"],
  ["get-the-biggest-sports-news", "Las noticias deportivas más importantes", "skiing", "26 de diciembre de 2018", "2018/12/sports_18-1.jpg", "admin"],
  ["gideon-levy-has-no-sympathy", "Gideon Levy no muestra simpatía", "world", "26 de diciembre de 2018", "2018/12/world_10.jpg", "admin"],
  ["girls-basketball-top-20", "Top 20 de baloncesto femenino", "sports", "26 de diciembre de 2018", "2018/12/sports_15-1.jpg", "admin"],
  ["gunmen-storm-foreign-ministry-in-tripoli", "Hombres armados asaltan el Ministerio en Trípoli", "world", "31 de diciembre de 2018", "2018/12/world_5.jpg", "admin"],
  ["hackers-can-steal-your-financial", "Los hackers pueden robar tus datos financieros", "health", "26 de diciembre de 2018", "2018/12/health_14.jpg", "admin"],
  ["heat-and-hydration-this-ramadan", "Calor e hidratación durante el Ramadán", "fashion", "9 de septiembre de 2019", "2019/09/9-720x570.jpg", "admin"],
  ["highway-of-death-to-panama-ligula-eget-dolor", "La carretera de la muerte hacia Panamá", "political-war", "26 de diciembre de 2018", "2018/12/25.jpg", "admin"],
  ["how-to-cheat-on-your-diet", "Cómo hacer trampas en tu dieta", "health", "31 de diciembre de 2018", "2018/12/26-720x570.jpg", "admin"],
  ["how-to-lose-your-love-handles-have-surpassed", "Cómo perder los michelines que ya has superado", "health", "31 de diciembre de 2018", "2018/12/tech4-760x475.jpg", "admin"],
  ["humble-hamlet-to-skiing-mecca", "De humilde aldea a meca del esquí", "cricket", "31 de diciembre de 2018", "2018/12/sports_3.jpg", "admin"],
  ["if-they-make-a-move-we-will-hit-them-in-the-head", "Si se mueven, les daremos en la cabeza", "fashion", "10 de septiembre de 2019", "2019/09/3-720x570.jpg", "admin"],
  ["indian-mills-to-export-3ml-tonnes-of-sugar", "Las fábricas indias exportarán tres millones de toneladas de azúcar", "markets", "26 de diciembre de 2018", "2018/12/39-720x570.jpg", "admin"],
  ["inside-budapests-unicum-distillery", "Dentro de la destilería Unicum de Budapest", "world", "30 de diciembre de 2018", "2018/12/world_8.jpg", "admin"],
  ["investigation-into-uk-poverty", "Investigación sobre la pobreza en el Reino Unido", "world", "26 de diciembre de 2018", "2018/12/world_11.jpg", "admin"],
  ["its-something-that-i-wanted-go-to-achieve-2", "Eso es algo que quería conseguir", "business", "26 de diciembre de 2018", "2018/12/41.jpg", "admin"],
  ["japanese-town-that-pays-cash-for-kids-2", "Una localidad japonesa paga a las familias por sus hijos", "world", "10 de enero de 2019", "2019/01/12.jpg", "admin"],
  ["lanka-town-under-curfew-anti-muslim", "Localidad bajo toque de queda tras ataques anti musulmanes", "politics", "15 de enero de 2019", "2019/09/28-720x570.jpg", "eyamin"],
  ["leafing-through-englands-cricket", "Hojas del cricket inglés", "football", "31 de diciembre de 2018", "2018/12/sports_8-1.jpg", "admin"],
  ["mikaela-shiffrin-clinches-historic-win", "Mikaela Shiffrin consigue una victoria histórica", "cricket", "31 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["millions-vote-in-philippine-elections", "Millones votan en las elecciones generales de Filipinas", "science", "26 de diciembre de 2018", "2018/12/seience_4.jpg", "admin"],
  ["mirandas-new-hamilton-song", "La nueva canción de Hamilton de Miranda", "showbiz", "26 de diciembre de 2018", "2018/12/music_8.jpg", "admin"],
  ["mumbai-thrill-on-way-to-the-record-4th", "La emoción de Mumbai camino del cuarto récord", "sports", "31 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["north-south-korean-joint-music-performance", "Coreas protagonizan una actuación musical conjunta", "showbiz", "12 de enero de 2019", "2019/01/tech1-720x570.jpg", "admin"],
  ["otto-warmbier-500-million", "Otto Warmbier, 500 millones de dólares", "world", "26 de diciembre de 2018", "2018/12/world_14.jpg", "admin"],
  ["paddy-processing-establish-roads-poses", "El procesamiento del arroz y las carreteras", "politics", "26 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["pjesma-happy-je-soundtrack-filma-lady", "La temporada musical arranca con Delu Buddy", "showbiz", "11 de enero de 2019", "2019/01/music_4-760x475.jpg", "admin"],
  ["progressively-maintain-extensive", "Mantener de forma progresiva una amplia cobertura", "lifestyle", "10 de septiembre de 2019", "2019/09/life-style-720x570.jpg", "admin"],
  ["ranking10-sports-of-2018", "Top 10 deportivo de 2018", "skiing", "26 de diciembre de 2018", "2018/12/sports_20.jpg", "admin"],
  ["redskins-josh-johnson", "Josh Johnson, de los Redskins", "sports", "26 de diciembre de 2018", "2018/12/sports_16-1.jpg", "admin"],
  ["resume-commercial-whaling", "Reanudar la caza comercial de ballenas", "world", "26 de diciembre de 2018", "2018/12/world_13.jpg", "admin"],
  ["samsung-hoping-to-extinguish", "Samsung espera extinguir la competencia", "science", "26 de diciembre de 2018", "2018/12/seience_2.jpg", "admin"],
  ["small-parties-back-junta-chief-to-stay-in-power", "Pequeños partidos respaldan al jefe de la junta", "world", "31 de diciembre de 2018", "2018/12/world_2-1.jpg", "admin"],
  ["small-parties-back-junta-chief-to-stay-in-power-2", "Pequeños partidos respaldan al jefe de la junta (II)", "football", "31 de diciembre de 2018", "2018/12/sports_10-1.jpg", "admin"],
  ["soundtrack-filma-lady-exclusive-music", "Banda sonora exclusiva de la película Lady", "showbiz", "8 de septiembre de 2019", "2019/09/music_1-720x570.jpg", "admin"],
  ["south-korea-bans-major-supermarkets", "Corea del Sur prohíbe los grandes supermercados", "world", "31 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["spiritual-home-of-the-jet-set-ac-turpis", "El hogar espiritual de la jet set", "cricket", "31 de diciembre de 2018", "2018/12/18.jpg", "admin"],
  ["students-got-there", "Los estudiantes llegaron hasta allí", "health", "21 de diciembre de 2018", "2018/12/health_15.jpg", "admin"],
  ["students-got-there-protect", "Los estudiantes llegaron para proteger", "health", "19 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["super-shiffrin-ends-2018-with-double", "Shiffrin cierra 2018 con un doblete", "cricket", "31 de diciembre de 2018", "2018/12/sports_4.jpg", "admin"],
  ["survived-not-only-five-centuries", "Sobrevivió no solo cinco siglos", "lifestyle", "10 de septiembre de 2019", "2019/09/29-720x570.jpg", "admin"],
  ["terrorism-concerns-get-tourists", "El terrorismo aleja a los turistas", "science", "26 de diciembre de 2018", "2018/12/tech2-720x570.jpg", "admin"],
  ["the-annual-running-of-the-burros", "¿La carrera anual de los burros?", "health", "31 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["the-best-thing-about-running", "Lo mejor de correr", "health", "26 de diciembre de 2018", "2018/12/health_11-1.jpg", "admin"],
  ["the-chef-whos-getting-young", "El chef que se hace joven", "health", "26 de diciembre de 2018", "2018/12/health_10-1.jpg", "admin"],
  ["the-horse-that-america-made", "El caballo que creó Estados Unidos", "football", "31 de diciembre de 2018", "2018/12/sports_6.jpg", "admin"],
  ["the-music-industry-is-yet-to-have-its-metoo-moment", "La industria musical aún no tiene su momento #MeToo", "showbiz", "12 de enero de 2019", "2019/01/music_2.-720x570.jpg", "admin"],
  ["top-10-holiday-the-world", "Top 10 de vacaciones en el mundo", "skiing", "26 de diciembre de 2018", "2018/12/sports_19-1.jpg", "admin"],
  ["toshiba-profit-based-upto-the-business", "El beneficio de Toshiba impulsa el negocio", "business", "31 de diciembre de 2018", "2018/12/33.jpg", "admin"],
  ["trump-fires-back-at-sen", "Trump responde al senador", "world", "26 de diciembre de 2018", "2018/12/world_16.jpg", "admin"],
  ["two-firms-to-raise-tk-25cr-through-board", "Dos empresas recaudarán 25 crore de taka en bolsa", "business", "31 de diciembre de 2018", "2018/12/15.jpg", "admin"],
  ["two-firms-to-raise-tk-25cr-through-board-2", "Dos empresas recaudarán 25 crore de taka en bolsa (II)", "markets", "26 de diciembre de 2018", "2018/12/42.jpg", "admin"],
  ["two-loser-idaho-pot-smugglers-out-call-911", "Dos narcotraficantes de Idaho llaman al 911", "fashion", "11 de enero de 2019", "2019/01/fashion_3-760x475.jpg", "eyamin"],
  ["uk-seeks-early-deal-with-eu", "El Reino Unido busca un acuerdo anticipado con la UE", "science", "26 de diciembre de 2018", "2018/12/seience_3.jpg", "admin"],
  ["vote-in-the-last-semifinal", "Vota en la última semifinal", "sports", "26 de diciembre de 2018", "2018/12/sports_21.jpg", "admin"],
  ["weak-implementation-the-hcs-guidelines", "Débil aplicación de las directrices del Alto Comisionado", "skiing", "26 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["when-an-unknown-printer-galley", "Cuando un impresor desconocido..." , "lifestyle", "10 de septiembre de 2019", "2019/09/5-720x570.jpg", "admin"],
  ["why-couldnt-we-protect-nurse", "¿Por qué no pudimos proteger a la enfermera?", "health", "31 de diciembre de 2018", "2019/09/28-720x570.jpg", "admin"],
  ["why-is-pizza-so-addictive", "¿Por qué la pizza es tan adictiva?", "health", "31 de diciembre de 2018", "2018/12/health_7.jpg", "admin"],
  ["why-this-jockey-is-a-slave-to-flying-unknown-printer", "Por qué este jinete es un esclavo del vuelo", "cricket", "31 de diciembre de 2018", "2018/12/16-760x475.jpg", "admin"],
  ["william-morris-collection-klubhaus", "La colección William Morris de Klubhaus", "fashion", "11 de enero de 2019", "2019/01/11-720x570.jpg", "admin"],
  ["withdrawal-benefits-turkey-most", "La retirada beneficia sobre todo a Turquía", "world", "26 de diciembre de 2018", "2018/12/world_9.jpg", "admin"],
  ["young-afghan-amputee-dancing-performance", "Joven afgano amputado protagoniza una danza", "health", "31 de diciembre de 2018", "2018/12/10-720x570.jpg", "admin"],
  ["young-afghan-amputee-joy-at-dancing", "La alegría de bailar de un joven afgano amputado", "showbiz", "26 de diciembre de 2018", "2018/12/music_7.jpg", "admin"],
];

const videoSlugs = new Set([
  "can-travel-to-the-north-inter-faster",
  "china-strikes-back-at-us-only-five-on-centuries",
  "committee-to-meet-again-to-fix-deadline",
  "two-firms-to-raise-tk-25cr-through-board",
  "lanka-town-under-curfew-anti-muslim",
]);

function buildBody(seed: Seed, index: number): ArticleBlock[] {
  const [, title, , , ,] = seed;
  const category = getCategory(seed[2]);
  const lowerTitle = title.charAt(0).toLowerCase() + title.slice(1);
  return [
    {
      type: "paragraph",
      text: `${title} marca un nuevo capítulo en la agenda de ${category.name.toLowerCase()}. La jornada dejó declaraciones, cifras y una lectura política que ya se comenta en los despachos y en la calle. Los equipos de esta redacción siguieron cada anuncio, contrastaron versiones y ordenaron los datos para explicar qué cambió, quiénes resultan afectados y por qué el asunto ocupa un lugar central en el debate público de las próximas horas.`,
    },
    {
      type: "quote",
      text: `Estamos ante un momento que exige precisión, contexto y una mirada a largo plazo; las decisiones de hoy definirán el escenario de mañana.`,
    },
    {
      type: "paragraph",
      text: `Los protagonistas explicaron que ${lowerTitle} no es un hecho aislado, sino el resultado de una secuencia de decisiones tomadas en las últimas semanas. Fuentes consultadas por esta redacción coinciden en que el contexto explica la magnitud del anuncio y anticipan nuevas conversaciones en los próximos días.`,
    },
    {
      type: "image",
      src: "/assets/uploads/2018/12/blog-detail1.jpg",
      alt: `Imagen de contexto sobre ${title}`,
      caption: "El contexto regional permite leer el alcance de la decisión y sus consecuencias.",
    },
    {
      type: "paragraph",
      text: `En ${category.name.toLowerCase()}, los analistas destacan tres claves: la rapidez de la reacción oficial, el impacto en los sectores vinculados y la incertidumbre sobre los próximos pasos. Cada una de esas variables condicionará el debate de los próximos días y obligará a revisar las previsiones que se manejaban hasta ahora. Los especialistas consultados insisten en que la lectura debe hacerse con cautela, porque los datos todavía son parciales y las posiciones pueden cambiar cuando se conozcan los informes completos.`,
    },
    { type: "heading", text: "Un escenario que cambia las prioridades", level: 2 },
    {
      type: "paragraph",
      text: `La reacción oficial llegó con rapidez y estuvo acompañada de una serie de gestos políticos que buscan transmitir control sobre la situación. Sin embargo, detrás del anuncio persisten dudas sobre los tiempos de aplicación, los recursos disponibles y la coordinación entre las distintas áreas del Estado. Esos puntos serán decisivos para medir el impacto real de ${lowerTitle} en la vida cotidiana.`,
    },
    { type: "heading", text: "Claves para entender lo que viene", level: 3 },
    {
      type: "paragraph",
      text: `La cobertura continuará con información verificada, testimonios de primera mano y el seguimiento de los compromisos anunciados. ${index % 2 === 0 ? "La redacción mantendrá actualizado este reportaje a medida que se conozcan nuevos datos." : "Los equipos de investigación revisarán los documentos disponibles antes de publicar nuevas conclusiones."} Por ahora, lo que está claro es que el debate público seguirá abierto y que las próximas decisiones tendrán un peso decisivo en el rumbo de los acontecimientos.`,
    },
  ];
}

export const articles: Article[] = seeds.map((seed, index) => {
  const [slug, title, categorySlug, date, imagePath, author] = seed;
  const category = getCategory(categorySlug);
  return {
    slug,
    title,
    excerpt: `${title}. Una crónica con datos, contexto y las claves para entender lo ocurrido en ${category.name.toLowerCase()}.`,
    category: categorySlug,
    categoryName: category.name,
    categoryColor: category.color,
    author,
    date,
    image: `/assets/uploads/${imagePath}`,
    readMinutes: 4 + (index % 6),
    views: 820 + ((index * 137) % 5400),
    comments: index % 7,
    tags: index % 3 === 0 ? ["libro", "actualidad"] : ["actualidad"],
    body: buildBody(seed, index),
    video: videoSlugs.has(slug) ? "https://www.youtube.com/watch?v=Cdajfy4voyY" : undefined,
  };
});

export function imageAspectRatio(src: string): string {
  const match = src.match(/-(\d+)x(\d+)\.(?:jpg|jpeg|png|webp)$/i);
  return match ? `${match[1]} / ${match[2]}` : "16 / 10";
}

export const articleBySlug = new Map(articles.map((article) => [article.slug, article]));

export function getArticle(slug: string): Article | undefined {
  return articleBySlug.get(slug);
}

export function getArticlesByCategory(slug: string): Article[] {
  return articles.filter((article) => article.category === slug);
}

export function getArticlesByAuthor(slug: string): Article[] {
  return articles.filter((article) => article.author === slug);
}

export function getArticlesByTag(tag: string): Article[] {
  return articles.filter((article) => article.tags.includes(tag));
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const sameCategory = articles.filter((item) => item.slug !== article.slug && item.category === article.category);
  const rest = articles.filter((item) => item.slug !== article.slug && item.category !== article.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getPopularArticles(limit = 6): Article[] {
  return [...articles].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function getLatestArticles(limit = 8): Article[] {
  return articles.slice(-limit).reverse();
}

export function searchArticles(query: string): Article[] {
  const normalized = query.trim().toLocaleLowerCase("es");
  if (!normalized) return [];
  return articles.filter((article) =>
    [article.title, article.excerpt, article.categoryName, ...article.tags]
      .join(" ")
      .toLocaleLowerCase("es")
      .includes(normalized),
  );
}
