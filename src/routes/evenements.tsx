import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroClub from "@/assets/hero-club.jpg";
import flambe from "@/assets/flambe.jpg";
import cocktail from "@/assets/cocktail.jpg";

export const Route = createFileRoute("/evenements")({
  head: () => ({
    meta: [
      { title: "Événements — Picasso Cotonou" },
      { name: "description", content: "Soirées jazz, DJ sets, privatisations et événements signatures au Picasso Steak House & Club, Cotonou." },
      { property: "og:title", content: "Événements — Picasso Cotonou" },
      { property: "og:description", content: "Agenda des soirées et événements privés au Picasso." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Events,
});

const events = [
  { date: "Ven 21 Juin", title: "Afro House Night", who: "DJ Kael · Résident", img: heroClub, tag: "Club" },
  { date: "Sam 22 Juin", title: "Picasso Open Format", who: "DJ Vinka · Invitée", img: cocktail, tag: "Club" },
  { date: "Dim 23 Juin", title: "Sunday Jazz Live", who: "Eli & The Brass Trio", img: flambe, tag: "Live" },
  { date: "Ven 28 Juin", title: "Steak & Champagne", who: "Accord viande × Veuve Clicquot", img: flambe, tag: "Dîner" },
  { date: "Sam 29 Juin", title: "Hip-Hop Heritage", who: "DJ Sly + MC live", img: heroClub, tag: "Club" },
  { date: "Dim 30 Juin", title: "Jazz & Soul Brunch", who: "Live band · 13h-16h", img: cocktail, tag: "Brunch" },
];

function Events() {
  return (
    <Layout>
      <section className="py-24 md:py-32 border-b border-border">
        <div className="container-edge">
          <div className="uppercase-eyebrow mb-6">Agenda</div>
          <h1 className="font-display text-5xl md:text-7xl text-cream text-balance max-w-3xl leading-[0.95]">
            Chaque soir, un rendez-vous différent.
          </h1>
          <p className="mt-6 text-muted-foreground text-lg max-w-2xl">
            Soirées DJ, jazz live, dîners-accords, événements privés. Picasso programme la nuit cotonouvienne.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-edge grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e) => (
            <article key={e.title} className="group relative aspect-[4/5] overflow-hidden border border-border">
              <img src={e.img} alt={e.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={800} height={1000} />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />
              <div className="absolute top-5 left-5 bg-night/80 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold font-semibold border border-gold/40">
                {e.tag}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold">{e.date}</div>
                <h3 className="font-display text-3xl text-cream mt-2">{e.title}</h3>
                <div className="text-cream/75 text-sm mt-1">{e.who}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-24 bg-gradient-night border-t border-border">
        <div className="container-edge grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="uppercase-eyebrow mb-4">Privatisations</div>
            <h2 className="font-display text-4xl md:text-5xl text-cream text-balance leading-tight">
              Privatisez Picasso. Restaurant, club, ou les deux.
            </h2>
            <p className="mt-6 text-muted-foreground text-lg">
              Anniversaires, mariages, dîners d'entreprise, lancements de marque.
              Notre équipe événementielle compose une soirée sur mesure, autour de votre univers.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center border border-gold/60 text-gold px-7 py-4 text-xs uppercase tracking-[0.25em] font-semibold rounded-sm hover:bg-gold/10 transition">
              Demander un devis
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={heroClub} alt="" className="aspect-square object-cover" loading="lazy" width={500} height={500} />
            <img src={flambe} alt="" className="aspect-square object-cover translate-y-8 clip-cubist-1" loading="lazy" width={500} height={500} />
          </div>
        </div>
      </section>
    </Layout>
  );
}
