import raymiImg from "../assets/Raymi.png";
import cinescopeImg from "../assets/Cinescope.png";
import senaCLImg from "../assets/SenaCL.png";

export interface Project {
  id: string;
  name: string;
  description: { es: string; en: string };
  tags: string[];
  github: string;
  demo: string;
  image: string;
  imageAlt: { es: string; en: string };
}

export const projects: Project[] = [
  {
    id: "raymi",
    name: "RAYMI",
    image: raymiImg,
    imageAlt: {
      es: "Vista previa del sitio web de RAYMI, portafolio de fotografía peruana",
      en: "Preview of the RAYMI website, a Peruvian photography portfolio",
    },
    description: {
      es: "La vitrina digital de un fotógrafo peruano. Una página que transmite calidez y profesionalismo, donde las imágenes hablan solas: retratos urbanos, bautizos, paisajes, maternidad, motos en acción. Con un solo vistazo el visitante entiende el estilo, servicios y precios, y puede contactar directamente.",
      en: "The digital showcase of a Peruvian photographer. A page that feels warm and professional, where images speak for themselves: urban portraits, baptisms, landscapes, motherhood, motorcycles in motion. At a glance, visitors understand the style, services and pricing, and can reach out directly.",
    },
    tags: ["React 18", "Vite 5", "EmailJS", "TailwindCSS", "Responsive"],
    github: "https://github.com/ju4n0ff/raymi",
    demo: "https://raymi.vercel.app/",
  },
  {
    id: "cinescope",
    name: "CINESCOPE",
    image: cinescopeImg,
    imageAlt: {
      es: "Vista previa de CINESCOPE, plataforma de películas y series",
      en: "Preview of CINESCOPE, a movies and series platform",
    },
    description: {
      es: "Plataforma para descubrir y opinar sobre películas y series. Los usuarios navegan el catálogo por género, ven detalles, califican con estrellas, escriben reseñas, dan like/dislike, comentan y guardan favoritos. Incluye registro con verificación por correo, perfil con actividad y panel administrativo para gestionar catálogo y moderar reseñas. Diseño responsive con carrusel de trailers.",
      en: "A platform to discover and review films and series. Users browse the catalog by genre, view details, rate with stars, write reviews, like/dislike, comment, and save favorites. Includes email-verified sign-up, an activity profile, and an admin panel to manage the catalog and moderate reviews. Responsive design with a trailer carousel.",
    },
    tags: ["Angular", "Spring Boot", "PostgreSQL", "JWT", "Supabase", "Swiper"],
    github: "https://github.com/ju4n0ff/peliculasWeb",
    demo: "https://ciscope.vercel.app/home",
  },
  {
    id: "senacl",
    name: "SeñaCL",
    image: senaCLImg,
    imageAlt: {
      es: "Vista previa de SeñaCL, traductor de Lengua de Señas Chilena",
      en: "Preview of SeñaCL, a Chilean Sign Language translator",
    },
    description: {
      es: "Traductor de Lengua de Señas Chilena (LSCh) a texto y voz en tiempo real. La cámara detecta las señas y el sistema las interpreta al instante, sin enviar el video a ningún servidor. Construido con Angular, FastAPI y Supabase, usa MediaPipe para el seguimiento de manos y un modelo de machine learning entrenado para reconocer las señas. Nació enfocado en Chile y está preparado para expandirse próximamente a México y Perú.",
      en: "A Chilean Sign Language (LSCh) translator that turns signs into text and speech in real time. The camera detects signs and the system interprets them instantly, without sending video to any server. Built with Angular, FastAPI and Supabase, it uses MediaPipe for hand tracking and a machine learning model trained to recognize signs. It started focused on Chile and is ready to expand soon to Mexico and Peru.",
    },
    tags: ["Angular", "FastAPI", "Supabase", "MediaPipe", "Machine Learning"],
    github: "https://github.com/ju4n0ff/se-ascl",
    demo: "https://singcl.vercel.app/",
  },
];