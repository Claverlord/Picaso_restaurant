import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroClub from "@/assets/hero-club.jpg";
import cocktail from "@/assets/cocktail.jpg";

export const Route = createFileRoute("/club")({
  head: () => ({
    meta: [
      { title: "Le Club — Picasso Cotonou · Nightlife Premium" },
      { name: "description", content: "Le club select du Picasso : DJ résidents, soirées jazz, tables VIP bouteille. Vendredi, samedi, dimanche dès 23h." },
      { property: "og:title", content: "Le Club — Picasso Cotonou" },
      { property: "og:description", content: "Quand le service se termine, la nuit commence. Tables VIP, DJ, champagne." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroClub },
    ],
  }),
  component: Club,
});

function Club() {
  return (
    <Layout>
      <section className="relative h-[80vh] min-h-[560px] -mt-20 overflow-hidden">
        <img src={heroClub} alt="Le Club Picasso de nuit" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative h-full container-edge flex flex-col justify-end pb-20">
          <div className="uppercase-eyebrow mb-6">Le Club · Ven · Sam · Dim</div>
          <h1 className="font-display text-5xl md:text-8xl text-cream leading-[0.95] max-w-4xl text-balance">
            Quand minuit sonne, <span className="text-ember">la salle change de peau.</span>
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container-edge grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="uppercase-eyebrow mb-4">L'expérience</div>
            <h2 className="font-display text-4xl md:text-5xl text-cream text-balance leading-tight">
              Un club select, à l'image de la maison.
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Après le service, les peintures cubistes s'effacent derrière les jeux de lumière.
              Sound system calibré, DJ résidents, soirées jazz live le dimanche, et une carte champagne
              & spiritueux à hauteur de l'adresse.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-5 text-sm">
              {[
                ["Dress code", "Chic. Tenues décontractées soignées acceptées avant minuit."],
                ["Âge minimum", "21 ans, sur présentation d'une pièce d'identité."],
                ["Tables VIP", "Bouteille minimum, service dédié, sparklers à la demande."],
                ["Capacité", "120 invités · Réservation conseillée."],
              ].map(([t, d]) => (
                <li key={t}>
                  <div className="text-gold uppercase tracking-[0.2em] text-[10px] font-semibold mb-1">{t}</div>
                  <div className="text-cream/85">{d}</div>
                </li>
              ))}
            </ul>
            <Link to="/reservation" className="mt-10 inline-flex items-center bg-gradient-ember text-primary-foreground px-7 py-4 text-xs uppercase tracking-[0.25em] font-semibold rounded-sm shadow-glow">
              Réserver une table VIP
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-gold/40 rotate-12 pointer-events-none" />
            <img src={cocktail} alt="Cocktail au club" className="relative w-full aspect-[4/5] object-cover shadow-elegant" loading="lazy" width={800} height={1000} />
          </div>
        </div>
      </section>

      {/* Tables formules */}
      <section className="py-24 bg-gradient-night border-y border-border">
        <div className="container-edge">
          <div className="text-center mb-14">
            <div className="uppercase-eyebrow mb-4">Tables VIP</div>
            <h2 className="font-display text-4xl md:text-5xl text-cream text-balance">Choisissez votre nuit.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <VIPCard tier="Lounge" price="150 000" people="4 à 6" includes={["1 bouteille de champagne", "Mixers à volonté", "Banquette dédiée"]} />
            <VIPCard tier="Premium" price="300 000" people="6 à 10" includes={["2 bouteilles premium", "Mixers à volonté", "Table privée + sparklers"]} highlight />
            <VIPCard tier="Magnum" price="500 000" people="10 à 15" includes={["Magnum champagne + 1 spiritueux", "Service dédié", "Entrée prioritaire"]} />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-edge text-center max-w-3xl mx-auto">
          <div className="uppercase-eyebrow mb-4">Programmation</div>
          <h2 className="font-display text-4xl md:text-5xl text-cream text-balance">Trois soirs, trois mondes.</h2>
          <div className="mt-12 grid sm:grid-cols-3 gap-6 text-left">
            {[
              ["Vendredi", "Afro House", "DJ résident — sets Afrobeats, Amapiano, Afro House jusqu'à 4h."],
              ["Samedi", "Open Format", "Hip-hop, R&B, hits internationaux. La grande nuit du week-end."],
              ["Dimanche", "Jazz & Soul", "Live band 22h → minuit, puis DJ groove jusqu'à 3h."],
            ].map(([day, theme, desc]) => (
              <div key={day} className="border border-border bg-charcoal/40 p-7">
                <div className="text-gold uppercase tracking-[0.25em] text-xs font-semibold">{day}</div>
                <h3 className="font-display text-3xl text-cream mt-3">{theme}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

function VIPCard({ tier, price, people, includes, highlight }: { tier: string; price: string; people: string; includes: string[]; highlight?: boolean }) {
  return (
    <div className={`relative p-8 border ${highlight ? "border-gold bg-gradient-to-b from-ember/10 to-transparent shadow-gold" : "border-border bg-charcoal/40"}`}>
      {highlight && <div className="absolute -top-3 left-8 bg-gold text-night text-[10px] uppercase tracking-[0.25em] font-bold px-3 py-1">Le plus demandé</div>}
      <div className="uppercase-eyebrow mb-3">{tier}</div>
      <div className="flex items-baseline gap-2 mb-1">
        <span className="font-display text-5xl text-cream">{price}</span>
        <span className="text-muted-foreground text-sm">FCFA</span>
      </div>
      <div className="text-muted-foreground text-sm mb-6">{people} personnes</div>
      <ul className="space-y-2 mb-8">
        {includes.map((i) => (
          <li key={i} className="text-sm text-cream/85 flex gap-2"><span className="text-gold">◆</span> {i}</li>
        ))}
      </ul>
      <Link to="/reservation" className="block text-center border border-gold/50 text-gold px-5 py-3 text-xs uppercase tracking-[0.25em] font-semibold hover:bg-gold/10 transition">
        Réserver
      </Link>
    </div>
  );
}
