import type { Metadata } from "next";
import Link from "next/link";

import { sanityFetch } from "../../../../sanity/lib/fetch";
import { SOBRE_IRIA_QUERY } from "../../../../sanity/lib/queries";
import { ENGLISH_SECTIONS } from "@/lib/recursos";
import {
  AuthorData,
  buildBreadcrumbSchema,
  buildGraph,
  buildHreflangAlternates,
  SITE_URL,
} from "@/lib/seo";
import { WA_MESSAGES, waHref } from "@/lib/whatsapp";

// Página para clientes, aparte de la página de venta /foreigners-in-mexico:
// quien llega aquí casi siempre tiene un siniestro o busca su póliza, así que
// las aseguradoras van primero y la ayuda por WhatsApp justo debajo.
// El soporte de siniestros es SOLO para clientes: el copy debe decirlo.
// Link corto: /english/resources (redirect en next.config.ts).

const PATH = "/foreigners-in-mexico/resources";

export const metadata: Metadata = {
  title: "Insurance Documents in English for Clients",
  description:
    "Claim forms, policy terms and brochures in English from the insurers Iria Talan works with, for her clients living in Mexico.",
  alternates: buildHreflangAlternates(PATH, "/recursos/documentos", PATH),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}${PATH}`,
    title: "Insurance Documents in English — Iria Talan",
    description:
      "Claim forms, policy terms and brochures in English, by insurer.",
  },
};

export default async function ForeignersResourcesPage() {
  const author = await sanityFetch<AuthorData | null>({
    query: SOBRE_IRIA_QUERY,
    tags: ["author"],
  }).catch(() => null);

  const ctaUrl = "/contacto#agendar";
  const whatsapp = author?.socialLinks?.whatsapp ?? "+525526786325";

  const pageSchema = buildGraph(
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Foreigners in Mexico", path: "/foreigners-in-mexico" },
      { name: "Insurance documents", path: PATH },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <main className="flex flex-col" lang="en">
        <section className="px-6 pt-16 pb-16 max-w-4xl mx-auto w-full">
          <p className="text-sm uppercase tracking-wider text-rif-gris">
            <Link href="/" className="hover:underline">Home</Link>
            {" / "}
            <Link href="/foreigners-in-mexico" className="hover:underline">
              Foreigners in Mexico
            </Link>
            {" / "}Documents
          </p>
          <h1 className="mt-6 font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-ink dark:text-cream-light">
            Insurance documents in English
          </h1>
          <p className="mt-4 text-lg text-warm-brown dark:text-cream-light/85 leading-relaxed max-w-2xl">
            Claim forms, policy terms and brochures. Choose your insurer to
            open its documents.
          </p>

          {ENGLISH_SECTIONS.map((section) => (
            <section key={section.key} className="mt-10 first-of-type:mt-8">
              <h2 className="font-serif text-2xl sm:text-3xl tracking-tight leading-tight text-ink dark:text-cream-light border-b border-rif-rojo/40 pb-2">
                {section.title}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {section.folders.map((f) =>
                  f.folderUrl ? (
                    <a
                      key={`${section.key}-${f.carrier}`}
                      href={f.folderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-5 rounded-xl border border-warm-brown/15 dark:border-warm-brown/30 hover:border-rif-rojo dark:hover:border-rif-rojo transition"
                    >
                      <div className="text-lg font-medium text-ink dark:text-cream-light leading-snug">
                        {f.carrier}
                      </div>
                      {f.contents && f.contents.length > 0 ? (
                        <div className="mt-1 text-sm text-warm-brown dark:text-cream-light/75">
                          {f.contents.join(" · ")}
                        </div>
                      ) : null}
                      <span className="mt-3 inline-block text-sm font-medium text-rif-rojo group-hover:underline whitespace-nowrap">
                        Open documents →
                      </span>
                    </a>
                  ) : (
                    <div
                      key={`${section.key}-${f.carrier}`}
                      className="p-5 rounded-xl border border-dashed border-warm-brown/20 dark:border-warm-brown/30"
                    >
                      <div className="text-lg font-medium text-ink/70 dark:text-cream-light/70 leading-snug">
                        {f.carrier}
                      </div>
                      <span className="mt-3 inline-block text-sm text-warm-brown/80 dark:text-cream-light/60">
                        Documents coming soon
                      </span>
                    </div>
                  )
                )}
              </div>
            </section>
          ))}

          <div className="mt-10 rounded-xl border border-warm-brown/15 dark:border-warm-brown/30 p-5 sm:p-6">
            <p className="font-medium text-ink dark:text-cream-light">
              For our clients only
            </p>
            <p className="mt-1 text-warm-brown dark:text-cream-light/85">
              Claim support is exclusive to our clients. If you&apos;re already one,
              message us and we&apos;ll help you with your insurer.
            </p>
            <a
              href={waHref(whatsapp, WA_MESSAGES.claimHelp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-rif-rojo text-white px-6 py-3 font-medium hover:opacity-90 transition"
            >
              WhatsApp us
            </a>
          </div>

          <p className="mt-10 text-sm text-warm-brown dark:text-cream-light/75 leading-relaxed">
            Not a client yet?{" "}
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-rif-rojo underline-offset-4 hover:underline"
            >
              Schedule an introductory call →
            </a>
          </p>
        </section>
      </main>
    </>
  );
}
