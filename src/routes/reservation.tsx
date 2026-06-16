import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import heroRestaurant from "@/assets/hero-restaurant.jpg";
import { useState } from "react";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Réserver — Picasso Cotonou · Table & VIP Club" },
      { name: "description", content: "Réservation unifiée Picasso : table restaurant ou VIP au club, en deux clics. Confirmation sous 15 minutes." },
      { property: "og:title", content: "Réserver — Picasso Cotonou" },
      { property: "og:description", content: "Réservez votre table de dîner ou votre table VIP au club." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Reservation,
});

type Mode = "restaurant" | "club";

function Reservation() {
  const [mode, setMode] = useState<Mode>("restaurant");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: mode === "club" ? "23:00" : "20:00",
    guests: 2,
    zone: "salle",
    occasion: "",
    notes: "",
  });

  function update<K extends keyof typeof form>(k: K, v: (typeof form)[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // No backend wired yet — production would POST to a server function or send via email/CRM
    setSent(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const zones = mode === "restaurant"
    ? [
        { id: "salle", label: "Salle principale", desc: "Cœur de la maison, tableaux et brasero" },
        { id: "alcove", label: "Alcôve Picasso", desc: "Intimiste · 2 à 4 personnes" },
        { id: "terrasse", label: "Terrasse", desc: "Air libre, lumière dorée" },
        { id: "chef", label: "Table du Chef", desc: "Face au feu · expérience live" },
      ]
    : [
        { id: "lounge", label: "VIP Lounge", desc: "4-6 pax · 1 bouteille" },
        { id: "premium", label: "VIP Premium", desc: "6-10 pax · 2 bouteilles" },
        { id: "magnum", label: "VIP Magnum", desc: "10-15 pax · Magnum + spiritueux" },
        { id: "danse", label: "Près de la piste", desc: "Au cœur de l'action" },
      ];

  return (
    <Layout>
      <section className="relative py-20 md:py-24 border-b border-border overflow-hidden">
        <img src={heroRestaurant} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-night" />
        <div className="relative container-edge text-center">
          <div className="uppercase-eyebrow mb-6">Réservation unifiée</div>
          <h1 className="font-display text-5xl md:text-7xl text-cream text-balance">Une table. Deux ambiances.</h1>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
            Choisissez votre soirée : dîner au steakhouse ou table VIP au club. Confirmation sous 15 minutes.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-edge max-w-3xl">
          {sent ? (
            <div className="border border-gold/50 bg-charcoal/60 p-10 md:p-14 text-center shadow-gold">
              <div className="uppercase-eyebrow mb-4">Demande reçue</div>
              <h2 className="font-display text-4xl md:text-5xl text-cream text-balance">Merci, {form.name.split(" ")[0] || "à très vite"} !</h2>
              <p className="mt-6 text-muted-foreground max-w-md mx-auto">
                Votre demande de réservation pour <strong className="text-cream">{form.guests}</strong> personnes
                le <strong className="text-cream">{form.date}</strong> à <strong className="text-cream">{form.time}</strong> a bien été transmise au maître d'hôtel.
                Vous recevrez une confirmation SMS au <strong className="text-cream">{form.phone}</strong> sous 15 minutes.
              </p>
              <button onClick={() => setSent(false)} className="mt-8 text-gold uppercase tracking-[0.25em] text-xs font-semibold link-underline">
                Nouvelle réservation
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-10">
              {/* Mode switch */}
              <div className="grid grid-cols-2 border border-border">
                {(["restaurant", "club"] as Mode[]).map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => {
                      setMode(m);
                      update("zone", m === "restaurant" ? "salle" : "lounge");
                      update("time", m === "club" ? "23:00" : "20:00");
                    }}
                    className={`py-5 text-xs uppercase tracking-[0.3em] font-semibold transition ${
                      mode === m ? "bg-gradient-ember text-primary-foreground" : "text-cream/70 hover:text-cream"
                    }`}
                  >
                    {m === "restaurant" ? "Restaurant" : "Club VIP"}
                  </button>
                ))}
              </div>

              {/* Zone */}
              <div>
                <Label>{mode === "restaurant" ? "Choisissez votre zone" : "Choisissez votre table"}</Label>
                <div className="grid sm:grid-cols-2 gap-3 mt-3">
                  {zones.map((z) => (
                    <button
                      type="button"
                      key={z.id}
                      onClick={() => update("zone", z.id)}
                      className={`text-left p-4 border transition ${
                        form.zone === z.id ? "border-gold bg-gold/5 shadow-gold" : "border-border hover:border-gold/50"
                      }`}
                    >
                      <div className="text-cream font-semibold">{z.label}</div>
                      <div className="text-muted-foreground text-xs mt-1">{z.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date / time / guests */}
              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="Date">
                  <input required type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Heure">
                  <input required type="time" value={form.time} onChange={(e) => update("time", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Convives">
                  <input required type="number" min={1} max={20} value={form.guests} onChange={(e) => update("guests", Number(e.target.value))} className={inputCls} />
                </Field>
              </div>

              {/* Contact */}
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nom complet">
                  <input required value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} placeholder="Jean Dupont" />
                </Field>
                <Field label="Téléphone">
                  <input required type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} placeholder="+229 ..." />
                </Field>
                <Field label="Email">
                  <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="vous@email.com" />
                </Field>
                <Field label="Occasion (optionnel)">
                  <select value={form.occasion} onChange={(e) => update("occasion", e.target.value)} className={inputCls}>
                    <option value="">—</option>
                    <option value="anniversaire">Anniversaire</option>
                    <option value="couple">Date night</option>
                    <option value="business">Dîner d'affaires</option>
                    <option value="famille">Famille</option>
                    <option value="celebration">Célébration</option>
                  </select>
                </Field>
              </div>

              <Field label="Demandes particulières">
                <textarea rows={4} value={form.notes} onChange={(e) => update("notes", e.target.value)} className={inputCls} placeholder="Allergies, gâteau surprise, table près du brasero, sparklers..." />
              </Field>

              <button type="submit" className="w-full bg-gradient-ember text-primary-foreground py-5 text-xs uppercase tracking-[0.3em] font-semibold rounded-sm shadow-glow hover:brightness-110 transition">
                Envoyer ma demande
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Ou appelez-nous directement au <a href="tel:+22945414141" className="text-gold link-underline">+229 45 41 41 41</a>
              </p>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}

const inputCls =
  "w-full bg-input/60 border border-border px-4 py-3 text-cream placeholder:text-muted-foreground focus:border-gold focus:outline-none transition";

function Label({ children }: { children: React.ReactNode }) {
  return <div className="uppercase-eyebrow">{children}</div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <div className="mt-2">{children}</div>
    </label>
  );
}
