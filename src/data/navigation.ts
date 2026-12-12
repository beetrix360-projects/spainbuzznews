export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
  featured?: { id: string; label: string; href: string; image: string }[];
  columns?: number;
};

export const navigation: NavItem[] = [
  {
    label: "Inicio",
    href: "/",
    children: [
      { label: "Inicio", href: "/" },
      { label: "Inicio dos", href: "/home-two" },
      { label: "Inicio tres", href: "/home-three" },
    ],
  },
  {
    label: "Mundo",
    href: "/category/world",
    columns: 5,
    featured: [
      { id: "menu-item-1814", label: "Se puede viajar más rápido al norte", href: "/can-travel-to-the-north-inter-faster", image: "/images/uploads/2018/12/world_4-1-300x172.jpg" },
      { id: "menu-item-1815", label: "Una localidad japonesa entrega dinero a las familias con hijos", href: "/japanese-town-that-pays-cash-for-kids-2", image: "/images/uploads/2019/01/12-300x172.jpg" },
      { id: "menu-item-1816", label: "Dentro de la destilería Unicum", href: "/inside-budapests-unicum-distillery", image: "/images/uploads/2018/12/world_8-300x172.jpg" },
      { id: "menu-item-1818", label: "El declive de Emmanuel Macron", href: "/small-parties-back-junta-chief-to-stay-in-power", image: "/images/uploads/2018/12/world_2-1-300x172.jpg" },
      { id: "menu-item-2966", label: "Asalto al Ministerio en Trípoli", href: "/gunmen-storm-foreign-ministry-in-tripoli", image: "/images/uploads/2018/12/world_5-300x172.jpg" },
    ],
  },
  { label: "Deportes", href: "/category/sports", columns: 4 },
  {
    label: "Negocios",
    href: "/category/business",
    columns: 5,
    featured: [
      { id: "menu-item-934", label: "China responde a Estados Unidos", href: "/china-strikes-back-at-us-only-five-on-centuries", image: "/images/uploads/2018/12/20-300x172.jpg" },
      { id: "menu-item-935", label: "Dos empresas acuden al mercado", href: "/two-firms-to-raise-tk-25cr-through-board", image: "/images/uploads/2018/12/15-300x172.jpg" },
      { id: "menu-item-936", label: "El comité fija un nuevo plazo", href: "/committee-to-meet-again-to-fix-deadline", image: "/images/uploads/2018/12/23-300x172.jpg" },
      { id: "menu-item-937", label: "Toshiba impulsa su beneficio", href: "/toshiba-profit-based-upto-the-business", image: "/images/uploads/2018/12/33-300x172.jpg" },
      { id: "menu-item-2967", label: "Sigue la pista a Santa en Navidad", href: "/two-firms-to-raise-tk-25cr-through-board-2", image: "/images/uploads/2018/12/42-300x172.jpg" },
    ],
  },
  {
    label: "Política",
    href: "/category/politics",
    columns: 5,
    featured: [
      { id: "menu-item-1826", label: "Vota en la última semifinal", href: "/vote-in-the-last-semifinal", image: "/images/uploads/2018/12/sports_21-300x172.jpg" },
      { id: "menu-item-1827", label: "Los bosques de Cox's Bazar", href: "/coxs-bazar-forests-into-grave-danger", image: "/images/uploads/2018/12/politics_4-1-300x172.jpg" },
      { id: "menu-item-1828", label: "Sigue la pista a Santa en Navidad", href: "/two-firms-to-raise-tk-25cr-through-board-2", image: "/images/uploads/2018/12/42-300x172.jpg" },
      { id: "menu-item-1829", label: "Trump responde al senador", href: "/trump-fires-back-at-sen", image: "/images/uploads/2018/12/world_16-300x172.jpg" },
      { id: "menu-item-2968", label: "Toque de queda en Sri Lanka", href: "/lanka-town-under-curfew-anti-muslim", image: "/images/uploads/2019/01/6-300x172.jpg" },
    ],
  },
  { label: "Espectáculos", href: "/category/showbiz" },
  { label: "Ciencia", href: "/category/science" },
  {
    label: "Salud",
    href: "/category/health",
    columns: 5,
    featured: [
      { id: "menu-item-1833", label: "El chef que se hace joven", href: "/the-chef-whos-getting-young", image: "/images/uploads/2018/12/health_10-1-300x172.jpg" },
      { id: "menu-item-1834", label: "Lo mejor de correr", href: "/the-best-thing-about-running", image: "/images/uploads/2018/12/health_11-1-300x172.jpg" },
      { id: "menu-item-1835", label: "Por qué la pizza es adictiva", href: "/why-is-pizza-so-addictive", image: "/images/uploads/2018/12/health_7-300x172.jpg" },
      { id: "menu-item-2969", label: "La carrera de los burros", href: "/the-annual-running-of-the-burros", image: "/images/uploads/2018/12/37-300x172.jpg" },
      { id: "menu-item-2970", label: "Las mejores películas de 2018", href: "/best-movies-of-2018-ranked", image: "/images/uploads/2018/12/health_9-1-300x172.jpg" },
    ],
  },
  { label: "Estilo de vida", href: "/category/lifestyle" },
  { label: "Tendencias", href: "/category/trending" },
];

export const footerLinks = [
  { label: "Sobre nosotros", href: "/about" },
  { label: "Contacto", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Galería", href: "/gallery-style-1" },
  { label: "Buscar", href: "/search" },
];
