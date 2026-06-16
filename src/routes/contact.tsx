import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Picasso Cotonou" },
      { name: "description", content: "Contactez Picasso Steak House & Club à Cotonou. Adresse, téléphone, horaires, privatisations." },
      { property: "og:title", content: "Contact — Picasso Cotonou" },
      { property: "og:description", content: "Adresse, téléphone, horaires et privatisations." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <section className="py-24 md:py-32 border-b border-border">
        <div className="container-edge">
          <div className="uppercase-eyebrow mb-6">Contact</div>
          <h1 className="font-display text-5xl md:text-7xl text-cream text-balance max-w-3xl">
            Une question, une privatisation, une envie ?
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="container-edge grid lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <Info eyebrow="Adresse">
              Piste Amalco, Haie-Vive<br />
              Cadjehoun · Cotonou, Bénin
            </Info>
            <Info eyebrow="Téléphone">
              <a href="tel:+22945414141" className="link-underline text-gold">+229 45 41 41 41</a>
            </Info>
            <Info eyebrow="Horaires">
              <table className="w-full max-w-sm text-sm">
                <tbody>
                  <tr><td className="py-1 pr-6 text-muted-foreground">Lundi → Jeudi</td><td className="text-cream">12h00 — 22h00</td></tr>
                  <tr><td className="py-1 pr-6 text-muted-foreground">Vendredi → Dimanche</td><td className="text-cream">12h00 — 23h00</td></tr>
                  <tr><td className="py-1 pr-6 text-muted-foreground">Le Club</td><td className="text-cream">Ven · Sam · Dim dès 23h00</td></tr>
                </tbody>
              </table>
            </Info>
            <Info eyebrow="Réseaux">
              <a href="https://www.tiktok.com/@picasso.steakhous" target="_blank" rel="noreferrer" className="link-underline text-gold mr-6">TikTok</a>
              <a href="https://www.instagram.com/picasso_togo/" target="_blank" rel="noreferrer" className="link-underline text-gold">Instagram</a>
            </Info>
          </div>

          <div className="relative min-h-[420px] border border-border overflow-hidden">
            <iframe
              title="Carte Picasso Cotonou"
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.39%2C6.35%2C2.40%2C6.36&layer=mapnik&marker=6.3566547%2C2.3952528"
              className="absolute inset-0 h-full w-full grayscale-[0.4] contrast-110"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Info({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="uppercase-eyebrow mb-3">{eyebrow}</div>
      <div className="text-cream text-lg">{children}</div>
    </div>
  );
}
