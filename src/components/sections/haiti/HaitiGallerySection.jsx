import {
  Camera,
  ImageIcon,
  Landmark,
  Mountain,
  Music4,
  Palette,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { GalleryViewer } from "../../ui/GalleryViewer";

const galleryCategories = [
  {
    id: "art",
    title: "Art haïtien",
    icon: Palette,
    cover:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1400&q=90",
    desc: "Peintures, sculptures, couleurs et expressions artistiques haïtiennes.",
    facts: ["Peinture", "Créativité", "Imaginaire"],
    images: [
      {
        title: "Peinture haïtienne",
        location: "Port-au-Prince, Haïti",
        category: "Art populaire contemporain",
        period: "XXe – XXIe siècle",
        technique: "Acrylique, toile, couleurs vives",
        importance:
          "L’art haïtien est reconnu pour son langage visuel intense, ses couleurs puissantes et ses références à la mémoire collective.",
        details: [
          "Expression artistique liée à la vie quotidienne.",
          "Présence de symboles spirituels et populaires.",
          "Transmission d’une identité culturelle forte.",
        ],
        desc: "Cette œuvre illustre la richesse de l’imaginaire haïtien, où les couleurs, les formes et les symboles racontent l’histoire d’un peuple créatif.",
        image:
          "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1600&q=90",
      },
      {
        title: "Atelier artistique",
        location: "Haïti",
        category: "Création artisanale",
        period: "Contemporain",
        technique: "Peinture, dessin, objets décoratifs",
        importance:
          "Les ateliers artistiques participent à la transmission des savoir-faire et au rayonnement de la culture haïtienne.",
        details: [
          "Lieu de création et de transmission.",
          "Valorisation de la main de l’artiste.",
          "Lien entre mémoire, quotidien et imagination.",
        ],
        desc: "Les ateliers d’art témoignent de la vitalité créative du pays et de la place importante de l’artiste dans la société haïtienne.",
        image:
          "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1600&q=90",
      },
    ],
  },
  {
    id: "culture",
    title: "Culture",
    icon: Music4,
    cover:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=90",
    desc: "Musique, danse, littérature, patrimoine immatériel et vie populaire.",
    facts: ["Kompa", "Rara", "Créole"],
    images: [
      {
        title: "Musique & rythmes",
        location: "Port-au-Prince, Haïti",
        category: "Patrimoine culturel immatériel",
        period: "Contemporain",
        technique: "Voix, percussions, instruments populaires",
        importance:
          "La musique est l’une des expressions les plus puissantes de l’identité haïtienne.",
        details: [
          "Présence forte dans les fêtes populaires.",
          "Lien entre mémoire, danse et transmission.",
          "Influence majeure dans la Caraïbe.",
        ],
        desc: "La musique haïtienne accompagne les fêtes, la mémoire et la vie quotidienne. Elle porte l’énergie collective d’un peuple profondément créatif.",
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=90",
      },
      {
        title: "Expression populaire",
        location: "Haïti",
        category: "Vie culturelle",
        period: "Tradition vivante",
        technique: "Danse, musique, célébration",
        importance:
          "Les rassemblements populaires révèlent la force communautaire et la vitalité culturelle du pays.",
        details: [
          "Rôle important de la communauté.",
          "Transmission entre générations.",
          "Présence de codes visuels et musicaux forts.",
        ],
        desc: "Une culture vivante portée par la communauté, les rythmes, la danse et les formes populaires d’expression.",
        image:
          "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=90",
      },
    ],
  },
  {
    id: "traditions",
    title: "Traditions",
    icon: Sparkles,
    cover:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=90",
    desc: "Fêtes populaires, carnaval, savoir-faire, rites et mémoire collective.",
    facts: ["Carnaval", "Fêtes", "Mémoire"],
    images: [
      {
        title: "Traditions populaires",
        location: "Jacmel, Haïti",
        category: "Tradition festive",
        period: "Transmission populaire",
        technique: "Masques, costumes, musique, danse",
        importance:
          "Les traditions populaires haïtiennes participent à la construction d’une mémoire collective riche et expressive.",
        details: [
          "Présence de couleurs et symboles forts.",
          "Lien avec l’histoire locale.",
          "Valorisation des savoir-faire communautaires.",
        ],
        desc: "Les traditions haïtiennes racontent l’histoire d’un peuple créatif et résilient, où la fête devient aussi mémoire.",
        image:
          "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=90",
      },
      {
        title: "Fête culturelle",
        location: "Haïti",
        category: "Célébration populaire",
        period: "Annuel / saisonnier",
        technique: "Musique, danse, rassemblement",
        importance:
          "Les fêtes culturelles renforcent l’identité collective et la transmission des traditions.",
        details: [
          "Expression de joie collective.",
          "Rôle central de la musique.",
          "Participation intergénérationnelle.",
        ],
        desc: "Couleurs, musique et rassemblements populaires donnent à la tradition haïtienne une présence unique.",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=90",
      },
    ],
  },
  {
    id: "nature",
    title: "Nature & Paysages",
    icon: Mountain,
    cover:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=90",
    desc: "Plages, montagnes, rivières, cascades et paysages exceptionnels.",
    facts: ["Plages", "Montagnes", "Caraïbes"],
    images: [
      {
        title: "Plage des Caraïbes",
        location: "Côte haïtienne",
        category: "Paysage naturel",
        period: "Patrimoine naturel",
        technique: "Littoral, mer, lumière tropicale",
        importance:
          "Le littoral haïtien fait partie des grands atouts naturels et touristiques du pays.",
        details: [
          "Eaux turquoise et sable clair.",
          "Paysage caribéen emblématique.",
          "Potentiel touristique important.",
        ],
        desc: "Un littoral tropical marqué par la beauté naturelle de la région caribéenne.",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=90",
      },
      {
        title: "Paysage naturel",
        location: "Haïti",
        category: "Montagnes & végétation",
        period: "Nature vivante",
        technique: "Relief, cascade, végétation tropicale",
        importance:
          "Les paysages naturels d’Haïti offrent une diversité remarquable entre montagnes, côtes et bassins.",
        details: [
          "Reliefs contrastés.",
          "Espaces propices à l’écotourisme.",
          "Grande richesse paysagère.",
        ],
        desc: "Montagnes, végétation et horizons tropicaux composent une identité naturelle forte.",
        image:
          "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=90",
      },
    ],
  },
  {
    id: "patrimoine",
    title: "Patrimoine",
    icon: Landmark,
    cover:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1400&q=90",
    desc: "Monuments, mémoire historique, architecture et sites emblématiques.",
    facts: ["1804", "Mémoire", "Monuments"],
    images: [
      {
        title: "Patrimoine historique",
        location: "Nord d’Haïti",
        category: "Mémoire nationale",
        period: "XIXe siècle",
        technique: "Architecture, pierre, fortification",
        importance:
          "Le patrimoine historique haïtien témoigne d’une histoire fondatrice pour les peuples libres.",
        details: [
          "Symbole de souveraineté.",
          "Mémoire de l’indépendance.",
          "Valeur historique universelle.",
        ],
        desc: "Le patrimoine haïtien témoigne d’une histoire fondatrice et universelle.",
        image:
          "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1600&q=90",
      },
      {
        title: "Architecture & mémoire",
        location: "Haïti",
        category: "Architecture patrimoniale",
        period: "Héritage historique",
        technique: "Architecture civile et monumentale",
        importance:
          "Les lieux de mémoire rappellent la profondeur historique et culturelle de la nation haïtienne.",
        details: [
          "Présence de traces historiques.",
          "Connexion entre territoire et mémoire.",
          "Transmission de l’identité nationale.",
        ],
        desc: "Des lieux qui portent la mémoire nationale et racontent la naissance d’une nation souveraine.",
        image:
          "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=1600&q=90",
      },
    ],
  },
];

export const HaitiGallerySection = () => {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const openCategory = (category) => {
    setSelectedCategory(category);
    setViewerOpen(true);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-white px-5 py-24 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(0,32,159,0.06),transparent_30%),radial-gradient(circle_at_90%_16%,rgba(210,16,52,0.06),transparent_30%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white">
              <Camera size={15} />
              Galerie immersive
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight text-primary md:text-5xl">
              Voir Haïti autrement.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-600">
              Choisissez une catégorie pour découvrir une galerie dédiée : art,
              culture, traditions, nature ou patrimoine.
            </p>

            <div className="mt-10 rounded-[2rem] bg-[#F7F8FB] p-5">
              <div className="flex items-start gap-3">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ImageIcon size={22} />
                </div>

                <div>
                  <p className="font-black text-primary">
                    Une galerie, plusieurs univers.
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Chaque catégorie ouvre son propre espace avec titre,
                    description, données importantes et images dédiées.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {galleryCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => openCategory(category)}
                  className={`group relative min-h-[250px] overflow-hidden rounded-[2rem] text-left shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                    index === 0 ? "sm:col-span-2 min-h-[330px]" : ""
                  }`}>
                  <img
                    src={category.cover}
                    alt={category.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

                  <div className="absolute left-5 top-5 flex size-13 items-center justify-center rounded-2xl bg-secondary text-white shadow-xl">
                    <Icon size={23} />
                  </div>

                  <div className="absolute bottom-0 p-6 text-white">
                    <h3 className="text-2xl font-black">{category.title}</h3>
    
                    <p className="mt-3 max-w-md text-sm leading-7 text-white/70">
                      {category.desc}
                    </p>

                    <p className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-white/55">
                      {category.images.length} photos
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <GalleryViewer
        images={selectedCategory?.images || []}
        category={selectedCategory}
        initialIndex={0}
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
      />
    </>
  );
};
