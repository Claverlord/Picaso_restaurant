import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroRestaurant from "@/assets/hero-restaurant.jpg";
import heroClub from "@/assets/hero-club.jpg";
import flambe from "@/assets/flambe.jpg";
import picanha from "@/assets/picanha.jpg";
import cocktail from "@/assets/cocktail.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Picasso Steak House Cotonou — Restaurant & Club" },
      { name: "description", content: "Steakhouse premium et club select à Cotonou. Viandes du monde, plats flambés, cocktails en flammes et nuits inoubliables. Haie-Vive, Cadjehoun." },
      { property: "og:title", content: "Picasso Steak House Cotonou — Restaurant & Club" },
      { property: "og:description", content: "Une performance culinaire le soir, un club select la nuit. Réservez votre table." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden -mt-20">
        <img src={heroRestaurant} alt="Salle Picasso Steak House" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative h-full container-edge flex flex-col justify-end pb-24 md:pb-32">
          <div className="max-w-3xl animate-rise">
            <div className="uppercase-eyebrow mb-6">Cotonou · Depuis 2023</div>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.1] text-balance">
              La viande devient <em className="text-gold not-italic">art</em>.
              <br />La nuit devient <span className="text-ember">scène</span>.
            </h1>
            <p className="mt-8 max-w-xl text-lg text-cream/80 leading-relaxed">
              Picasso réunit un steakhouse signature et un club select sous un même toit.
              Viandes du Brésil, d'Afrique du Sud et d'Argentine, flambées en salle.
              Puis, quand minuit sonne, les lumières changent.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/reservation" className="inline-flex items-center bg-gradient-ember text-primary-foreground px-7 py-4 text-xs uppercase tracking-[0.25em] font-semibold rounded-sm shadow-glow hover:brightness-110 transition">
                Réserver une table
              </Link>
              <Link to="/club" className="inline-flex items-center border border-gold/60 text-gold px-7 py-4 text-xs uppercase tracking-[0.25em] font-semibold rounded-sm hover:bg-gold/10 transition">
                Découvrir le club
              </Link>
            </div>
          </div>
        </div>
        {/* Cubist accent */}
        <div className="hidden md:block absolute top-32 right-10 w-40 h-40 border border-gold/40 rotate-12 clip-cubist-1 pointer-events-none" />
        <div className="hidden md:block absolute top-44 right-24 w-24 h-24 bg-ember/30 rotate-45 pointer-events-none animate-flicker" />
      </section>

      {/* Dual identity */}
      <section className="py-28">
        <div className="container-edge">
          <div className="grid md:grid-cols-2 gap-6">
            <DualCard
              eyebrow="Restaurant · 12h → 23h"
              title="Le Steakhouse"
              text="Brasero, copper pans, flambé en salle. Picanha brésilienne, club steak & lobster, cocktails en flammes. Une cuisine spectacle inspirée du cubisme."
              cta="Voir le menu"
              to="/menu"
              image={flambe}
            />
            <DualCard
              eyebrow="Club · Ven · Sam · Dim — 23h"
              title="Le Club"
              text="Quand le service se termine, la salle se transforme. DJ résidents, soirées jazz live, tables VIP bouteille. Code vestimentaire : chic."
              cta="Réserver une VIP"
              to="/club"
              image={heroClub}
              accent
            />
          </div>
        </div>
      </section>

      {/* Signature dishes */}
      <section className="py-28 bg-gradient-night">
        <div className="container-edge">
          <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
            <div>
              <div className="uppercase-eyebrow mb-4">Signatures</div>
              <h2 className="font-display text-4xl md:text-6xl text-cream max-w-xl text-balance">
                Des viandes du monde, traitées comme des œuvres.
              </h2>
            </div>
            <Link to="/menu" className="link-underline text-gold uppercase tracking-[0.25em] text-xs font-semibold">
              Carte complète →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <SignatureCard image={picanha} flag="🇧🇷" name="Picanha à la brésilienne" desc="Coupe noble du bœuf, croûte saisie, cœur rosé. Le geste signature de la maison." price="22 000 FCFA" />
            <SignatureCard image={flambe} flag="🇿🇦" name="Club Steak & Lobster" desc="Surf & turf premium : entrecôte sud-africaine, demi-homard grillé au beurre d'herbes." price="38 000 FCFA" />
            <SignatureCard image={cocktail} flag="🔥" name="Cocktail Flambé" desc="Préparé devant vous, sur un bar de spectacle. Recette maison du barman chef." price="6 500 FCFA" />
          </div>
        </div>
      </section>

      {/* Innovation: reservation USP */}
      <section className="py-28">
        <div className="container-edge grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="uppercase-eyebrow mb-4">Nouveauté</div>
            <h2 className="font-display text-4xl md:text-5xl text-cream text-balance leading-tight">
              Une seule réservation. Deux ambiances.
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Picasso est le premier établissement de Cotonou à proposer la
              <span className="text-gold"> réservation unifiée Table & VIP</span>.
              Dînez tôt, restez tard. Ou réservez directement votre table bouteille au club —
              en deux clics, depuis votre téléphone.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                ["Choix de zone", "Salle principale, alcôve Picasso, terrasse ou table VIP club."],
                ["Occasion sur mesure", "Anniversaire, business, date night — on prépare la table avant votre arrivée."],
                ["Confirmation instantanée", "Réponse SMS du maître d'hôtel sous 15 minutes."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  <div>
                    <div className="text-cream font-semibold">{t}</div>
                    <div className="text-muted-foreground text-sm">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/reservation" className="mt-10 inline-flex items-center bg-gradient-ember text-primary-foreground px-7 py-4 text-xs uppercase tracking-[0.25em] font-semibold rounded-sm shadow-glow">
              Réserver maintenant
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -left-8 w-32 h-32 border border-gold/40 rotate-12 clip-cubist-2 pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-ember/20 rotate-6 pointer-events-none" />
            <img src={heroClub} alt="Table VIP au club Picasso" className="relative w-full aspect-[4/5] object-cover shadow-elegant clip-cubist-1" width={800} height={1000} loading="lazy" />
          </div>
        </div>
      </section>

      {/* Reviews ribbon */}
      <section className="py-24 bg-charcoal/40 border-y border-border">
        <div className="container-edge text-center max-w-3xl mx-auto">
          <div className="uppercase-eyebrow mb-6">Ce qu'ils disent</div>
          <blockquote className="font-display text-2xl md:text-4xl text-cream italic leading-snug text-balance">
            « Belle adresse à Cotonou pour manger de la viande venue d'un peu partout dans le monde. J'ai apprécié le cadre qui sortait vraiment de l'ordinaire. »
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3 text-sm">
            <span className="text-gold">★★★★★</span>
            <span className="text-muted-foreground">4,6 / 5 · Avis clients</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32">
        <div className="container-edge text-center">
          <h2 className="font-display text-4xl md:text-6xl text-cream text-balance">
            Votre table vous attend.
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            Ouvert tous les jours dès 12h. Réservation conseillée pour le week-end.
          </p>
          <Link to="/reservation" className="mt-10 inline-flex items-center bg-gradient-ember text-primary-foreground px-9 py-5 text-xs uppercase tracking-[0.3em] font-semibold rounded-sm shadow-glow">
            Réserver une table
          </Link>
        </div>
      </section>
    </Layout>
  );
}

function DualCard({ eyebrow, title, text, cta, to, image, accent }: { eyebrow: string; title: string; text: string; cta: string; to: string; image: string; accent?: boolean }) {
  return (
    <Link to={to} className="group relative block aspect-[4/5] md:aspect-[5/6] overflow-hidden">
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" loading="lazy" width={900} height={1100} />
      <div className={`absolute inset-0 ${accent ? "bg-gradient-to-t from-night via-night/70 to-night/10" : "bg-gradient-to-t from-night via-night/60 to-transparent"}`} />
      <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
        <div className="uppercase-eyebrow mb-4">{eyebrow}</div>
        <h3 className="font-display text-4xl md:text-5xl text-cream mb-4">{title}</h3>
        <p className="text-cream/75 max-w-md mb-6">{text}</p>
        <span className="text-gold text-xs uppercase tracking-[0.25em] font-semibold">{cta} →</span>
      </div>
    </Link>
  );
}

function SignatureCard({ image, flag, name, desc, price }: { image: string; flag: string; name: string; desc: string; price: string }) {
  return (
    <article className="group bg-charcoal/60 border border-border overflow-hidden">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" width={800} height={600} />
      </div>
      <div className="p-7">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <h3 className="font-display text-2xl text-cream">{flag} {name}</h3>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
        <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
          <span className="text-gold font-semibold">{price}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Signature</span>
        </div>
      </div>
    </article>
  );
}
