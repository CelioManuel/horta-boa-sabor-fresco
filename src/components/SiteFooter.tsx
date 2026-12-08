import { Link } from "@tanstack/react-router";
import { Facebook, Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Link to="/" className="font-display text-xl text-primary">Horta Boa</Link>
          <p className="mt-1 text-sm text-muted-foreground">Fresco da nossa terra.</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary" href="mailto:geral@hortaboa.com"><Mail className="h-4 w-4" /> geral@hortaboa.com</a>
            <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary" href="tel:+258845630988"><Phone className="h-4 w-4" /> +258 845 630 988</a>
          </div>
        </div>
        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
          <Link to="/contactos" className="text-muted-foreground hover:text-primary">Contactos</Link>
          <Link to="/termos" className="text-muted-foreground hover:text-primary">Termos e Condições</Link>
          <Link to="/privacidade" className="text-muted-foreground hover:text-primary">Política de Privacidade</Link>
          <a href="https://www.facebook.com/hortaboamoz" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"><Facebook className="h-4 w-4" /> Facebook</a>
        </nav>
        <p className="border-t border-border pt-4 text-xs text-muted-foreground md:col-span-2">Horta Boa, Lda Copyright © 2026</p>
      </div>
    </footer>
  );
}