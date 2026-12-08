import { useServerFn } from "@tanstack/react-start";
import { ExternalLink, Facebook, Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Page, PageTitle } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm } from "@/lib/contact.functions";

const facebookPage = "https://www.facebook.com/hortaboamoz";
const facebookPlugin = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebookPage)}&tabs=&width=400&height=130&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=true`;
const locations = [
  ["Loja Machava", "https://maps.app.goo.gl/ECfXw2D9VymML3eb8"],
  ["Sede", "https://maps.app.goo.gl/QKNXYQ7bgEB9t6MC8"],
  ["Escritórios", "https://maps.app.goo.gl/FYyNY6pGuhvby8r2A"],
] as const;

export function ContactPage() {
  const sendContact = useServerFn(submitContactForm);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [formStartedAt, setFormStartedAt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => setFormStartedAt(Date.now()), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      await sendContact({ data: { name, email, phone, subject, message, website, formStartedAt } });
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setWebsite("");
      setFormStartedAt(Date.now());
      setNotice("A sua mensagem foi enviada. Obrigado por contactar a Horta Boa.");
    } catch {
      setNotice("Não foi possível enviar agora. Tente novamente ou use o telefone e o email apresentados nesta página.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Page wide>
      <PageTitle back="/" title="Contactos" subtitle="Fale com a equipa da Horta Boa ou encontre-nos nas nossas lojas." />
      <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="font-display text-2xl">Envie-nos uma mensagem</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">A sua mensagem será encaminhada para a equipa através do email geral@hortaboa.com.</p>
          <form className="mt-6 space-y-4" onSubmit={(event) => void submit(event)}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="contact-name">Nome</Label><Input id="contact-name" autoComplete="name" maxLength={100} required value={name} onChange={(event) => setName(event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="contact-email">Email</Label><Input id="contact-email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={(event) => setEmail(event.target.value)} /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="contact-phone">Telefone (opcional)</Label><Input id="contact-phone" type="tel" autoComplete="tel" maxLength={40} value={phone} onChange={(event) => setPhone(event.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="contact-subject">Assunto</Label><Input id="contact-subject" maxLength={120} required value={subject} onChange={(event) => setSubject(event.target.value)} /></div>
            </div>
            <div className="space-y-2"><Label htmlFor="contact-message">Mensagem</Label><Textarea id="contact-message" rows={6} minLength={10} maxLength={3000} required value={message} onChange={(event) => setMessage(event.target.value)} /></div>
            <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><Label htmlFor="contact-website">Website</Label><Input id="contact-website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></div>
            {notice && <p role="status" aria-live="polite" className="rounded-md bg-muted p-3 text-sm">{notice}</p>}
            <Button type="submit" size="lg" disabled={busy || formStartedAt === 0}>{busy ? "A enviar…" : "Enviar mensagem"}<Send /></Button>
          </form>
        </section>

        <aside className="space-y-8">
          <section aria-labelledby="contact-details-heading" className="border-t border-border pt-6 lg:border-t-0 lg:pt-0">
            <h2 id="contact-details-heading" className="font-display text-2xl">Fale connosco</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a className="flex min-w-0 items-center gap-3 rounded-md border border-border bg-card p-4 hover:border-primary" href="tel:+258845630988"><Phone className="h-5 w-5 shrink-0 text-primary" /><span><strong className="block text-sm">Telefone</strong><span className="text-sm text-muted-foreground">+258 845 630 988</span></span></a>
              <a className="flex min-w-0 items-center gap-3 rounded-md border border-border bg-card p-4 hover:border-primary" href="mailto:geral@hortaboa.com"><Mail className="h-5 w-5 shrink-0 text-primary" /><span><strong className="block text-sm">Email</strong><span className="break-all text-sm text-muted-foreground">geral@hortaboa.com</span></span></a>
            </div>
          </section>

          <section aria-labelledby="locations-heading" className="border-t border-border pt-6">
            <h2 id="locations-heading" className="font-display text-2xl">Onde nos encontrar</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {locations.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-md border border-border bg-card p-4 transition hover:border-primary"><span className="flex min-w-0 items-center gap-3"><MapPin className="h-5 w-5 shrink-0 text-primary" /><strong className="truncate text-sm">{label}</strong></span><ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground" /></a>)}
            </div>
          </section>

          <section aria-labelledby="social-heading" className="border-t border-border pt-6">
            <h2 id="social-heading" className="font-display text-2xl">Redes sociais</h2>
            <a href={facebookPage} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"><Facebook className="h-4 w-4" /> Horta Boa no Facebook <ExternalLink className="h-4 w-4" /></a>
            <div className="mt-4 max-w-full overflow-hidden rounded-md border border-border bg-card p-2">
              <iframe title="Página oficial da Horta Boa no Facebook, com opção Like" src={facebookPlugin} width="400" height="130" loading="lazy" className="block h-[130px] w-full max-w-[400px] border-0" />
            </div>
          </section>
        </aside>
      </div>
    </Page>
  );
}