import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/pages/ContactPage";
import { HortaBoaApp } from "@/components/HortaBoaApp";

export const Route = createFileRoute("/contactos")({
  head: () => ({ meta: [
    { title: "Contactos — Horta Boa" },
    { name: "description", content: "Contacte a Horta Boa, consulte as nossas lojas e encontre-nos no Facebook." },
    { property: "og:title", content: "Contactos — Horta Boa" },
    { property: "og:description", content: "Telefone, email, lojas e redes sociais da Horta Boa." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <HortaBoaApp view="page"><ContactPage /></HortaBoaApp>,
});