import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroRestaurant from "@/assets/hero-restaurant.jpg";
import heroClub from "@/assets/hero-club.jpg";
import flambe from "@/assets/flambe.jpg";
import picanha from "@/assets/picanha.jpg";
import cocktail from "@/assets/cocktail.jpg";
import surfTurf from "@/assets/surf-turf.jpg";

export const Route = createFileRoute("/galerie")({
  head: () => ({
    meta: [
      { title: "Galerie — Picasso Cotonou" },
      { name: "description", content: "Découvrez en images l'univers Picasso : salle, plats, cocktails et nuits du club." },
      { property: "og:title", content: "Galerie — Picasso Cotonou" },
      { property: "og:description", content: "Plongez dans l'univers visuel du Picasso." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroRestaurant },
    ],
  }),
  component: Gallery,
});

const items = [
  { src: heroRestaurant, alt: "Salle principale du Picasso", span: "md:col-span-2 md:row-span-2" },
  { src: picanha, alt: "Picanha à la brésilienne" },
  { src: cocktail, alt: "Cocktail flambé" },
  { src: flambe, alt: "Plat flambé en salle", span: "md:col-span-2" },
  { src: surfTurf, alt: "Surf & turf" },
  { src: heroClub, alt: "Le Club en soirée", span: "md:col-span-2 md:row-span-2" },
];

function Gallery() {
  return (
    <Layout>
      <section className="py-20 md:py-28 border-b border-border">
        <div className="container-edge text-center">
          <div className="uppercase-eyebrow mb-6">Galerie</div>
          <h1 className="font-display text-5xl md:text-7xl text-cream text-balance">L'univers Picasso, en images.</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="container-edge">
          <div className="grid md:grid-cols-4 grid-flow-dense gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[240px]">
            {items.map((i, idx) => (
              <figure key={idx} className={`overflow-hidden group ${i.span ?? ""}`}>
                <img
                  src={i.src}
                  alt={i.alt}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  loading="lazy"
                  width={1200}
                  height={900}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
