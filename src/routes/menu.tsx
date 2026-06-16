import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import picanha from "@/assets/picanha.jpg";
import surfTurf from "@/assets/surf-turf.jpg";
import flambe from "@/assets/flambe.jpg";
import cocktail from "@/assets/cocktail.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Picasso Steak House Cotonou" },
      { name: "description", content: "Carte du Picasso : viandes brésiliennes, sud-africaines, argentines. Plats flambés, cocktails signatures, vins du monde." },
      { property: "og:title", content: "Menu — Picasso Steak House Cotonou" },
      { property: "og:description", content: "Une carte qui célèbre la viande, le feu et le geste. Picasso Steak House, Haie-Vive." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: picanha },
    ],
  }),
  component: Menu,
});

const sections = [
  {
    name: "Entrées",
    items: [
      { n: "Carpaccio de bœuf", d: "Filet finement tranché, copeaux de parmesan, huile de truffe, roquette.", p: "9 500" },
      { n: "Foie gras poêlé", d: "Chutney de mangue locale, pain brioché toasté, fleur de sel.", p: "12 000" },
      { n: "Tartare de thon rouge", d: "Mangue, avocat, sésame, gingembre confit.", p: "10 500" },
      { n: "Burrata des Pouilles", d: "Tomates anciennes, basilic, huile d'olive vierge extra.", p: "8 000" },
    ],
  },
  {
    name: "Le brasero — viandes signatures",
    items: [
      { n: "🇧🇷 Picanha brésilienne", d: "Coupe noble du rumsteck, croûte de gros sel, cœur saignant.", p: "22 000", tag: "Signature" },
      { n: "🇿🇦 Club Steak & Lobster", d: "Entrecôte 350 g + demi-homard grillé, beurre maître d'hôtel.", p: "38 000", tag: "Premium" },
      { n: "🇦🇷 Bife de Chorizo", d: "Faux-filet argentin maturé 28 jours, chimichurri maison.", p: "26 000" },
      { n: "🥩 Côte de bœuf à partager", d: "1,2 kg, race Black Angus, os à moelle, frites maison.", p: "55 000", tag: "À partager" },
      { n: "🔥 Filet flambé au cognac", d: "Préparé en salle. Flamme dressée à votre table.", p: "28 000", tag: "Show" },
      { n: "🐟 Bar entier au sel", d: "Cuit en croûte, dressé devant vous, légumes du marché.", p: "24 000" },
    ],
  },
  {
    name: "Accompagnements",
    items: [
      { n: "Pommes grenailles au romarin", d: "", p: "3 500" },
      { n: "Gratin dauphinois truffé", d: "", p: "4 500" },
      { n: "Légumes du marché grillés", d: "", p: "3 500" },
      { n: "Salade verte mêlée", d: "", p: "3 000" },
    ],
  },
  {
    name: "Desserts",
    items: [
      { n: "Pot de glace tout chocolat", d: "L'incontournable de la maison.", p: "5 500", tag: "Best-seller" },
      { n: "Tarte fine aux pommes", d: "Caramel beurre salé, glace vanille bourbon.", p: "5 000" },
      { n: "Café gourmand cubiste", d: "Cinq mignardises, expresso.", p: "6 000" },
    ],
  },
  {
    name: "Bar à cocktails",
    items: [
      { n: "🔥 Cocktail flambé Picasso", d: "Création signature, préparée et flambée devant vous.", p: "6 500", tag: "Show" },
      { n: "Old Fashioned fumé", d: "Bourbon, fumée de hêtre, zeste d'orange.", p: "5 500" },
      { n: "Negroni Cubiste", d: "Triple gin, vermouth rouge, Campari, twist orange brûlé.", p: "5 500" },
      { n: "Mojito hibiscus", d: "Rhum blanc, hibiscus de Cotonou, citron vert, menthe.", p: "5 000" },
    ],
  },
] as const;

function Menu() {
  return (
    <Layout>
      <section className="relative py-24 md:py-32 border-b border-border overflow-hidden">
        <img src={flambe} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" aria-hidden width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-night" />
        <div className="relative container-edge text-center">
          <div className="uppercase-eyebrow mb-6">Carte du Picasso</div>
          <h1 className="font-display text-5xl md:text-7xl text-cream text-balance">La viande, traitée comme une œuvre.</h1>
          <p className="mt-6 max-w-2xl mx-auto text-muted-foreground text-lg">
            Sélection internationale. Maturation maison. Cuisson minute au feu de bois et au brasero.
            Prix en FCFA, service compris.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-edge grid gap-20">
          {sections.map((s, idx) => (
            <div key={s.name} className="grid md:grid-cols-[1fr_2fr] gap-10 md:gap-16">
              <div>
                <div className="sticky top-32">
                  <div className="uppercase-eyebrow mb-4">0{idx + 1}</div>
                  <h2 className="font-display text-3xl md:text-5xl text-cream text-balance leading-tight">{s.name}</h2>
                  <div className="hairline mt-6 w-24" />
                </div>
              </div>
              <ul className="divide-y divide-border">
                {s.items.map((it) => (
                  <li key={it.n} className="py-6 first:pt-0 last:pb-0 group">
                    <div className="flex items-baseline gap-4">
                      <h3 className="font-display text-xl md:text-2xl text-cream flex-1">{it.n}</h3>
                      <span className="font-display text-xl text-gold whitespace-nowrap">{it.p}</span>
                    </div>
                    {it.d && <p className="text-muted-foreground text-sm mt-1 leading-relaxed max-w-prose">{it.d}</p>}
                    {"tag" in it && it.tag && (
                      <span className="inline-block mt-3 text-[10px] uppercase tracking-[0.25em] text-ember font-semibold">— {it.tag}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-charcoal/40 border-y border-border">
        <div className="container-edge grid md:grid-cols-3 gap-10 items-center">
          <img src={picanha} alt="Picanha" className="aspect-square object-cover clip-cubist-1" loading="lazy" width={600} height={600} />
          <img src={surfTurf} alt="Surf & Turf" className="aspect-square object-cover" loading="lazy" width={600} height={600} />
          <img src={cocktail} alt="Cocktail flambé" className="aspect-square object-cover clip-cubist-2" loading="lazy" width={600} height={600} />
        </div>
      </section>
    </Layout>
  );
}
