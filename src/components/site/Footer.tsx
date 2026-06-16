import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-night border-t border-border mt-32">
      <div className="container-edge py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="Picasso" className="h-10 w-10" />
            <div>
              <div className="font-display text-2xl text-cream">Picasso</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Steak House · Le Club</div>
            </div>
          </div>
          <p className="text-muted-foreground max-w-md leading-relaxed">
            Une performance culinaire et une nuit cotonouvienne signée Picasso.
            Viandes du monde au feu vif, cocktails en flammes, jazz feutré et club select.
          </p>
        </div>

        <div>
          <div className="uppercase-eyebrow mb-4">Navigation</div>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link to="/menu" className="hover:text-gold">Menu Steakhouse</Link></li>
            <li><Link to="/club" className="hover:text-gold">Le Club</Link></li>
            <li><Link to="/evenements" className="hover:text-gold">Événements</Link></li>
            <li><Link to="/galerie" className="hover:text-gold">Galerie</Link></li>
            <li><Link to="/reservation" className="hover:text-gold">Réserver</Link></li>
          </ul>
        </div>

        <div>
          <div className="uppercase-eyebrow mb-4">Nous trouver</div>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>Piste Amalco, Haie-Vive</li>
            <li>Cotonou, Bénin</li>
            <li>
              <a href="tel:+22945414141" className="hover:text-gold">+229 45 41 41 41</a>
            </li>
            <li>
              <a href="https://www.tiktok.com/@picasso.steakhous" target="_blank" rel="noreferrer" className="hover:text-gold">TikTok @picasso.steakhous</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-edge py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Picasso Steak House. Tous droits réservés.</div>
          <div className="tracking-[0.2em] uppercase">Cotonou · Bénin</div>
        </div>
      </div>
    </footer>
  );
}
