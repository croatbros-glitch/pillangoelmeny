import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/wedding/brand";
import { Button } from "@/components/ui/button";
import { getLiveButterflyPartnerUrl } from "@/lib/live-butterfly";

const title = "Élő pillangó kiengedés esküvőre | Pillangó Élmény";
const description = "Élő pillangók ünnepélyes kiengedését keresed esküvőre vagy rendezvényre? Ismerd meg a lehetőségeket!";
const canonical = "https://www.pillangoelmeny.hu/elo-pillango-szolgaltatas";
const image = "https://www.pillangoelmeny.hu/img/elo-pillango.jpg";

export const Route = createFileRoute("/elo-pillango-szolgaltatas")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: canonical }],
  }),
  component: LiveButterflyPage,
});

export function LiveButterflyPage() {
  const partnerUrl = getLiveButterflyPartnerUrl();

  return (
    <main className="live-butterfly-page">
      <Brand />
      <div className="live-butterfly-page-content">
        <p className="section-label">Egy másik lehetőség</p>
        <h1>Élő pillangók ünnepélyes kiengedése</h1>
        <p className="body-copy">Ha az esküvődre vagy rendezvényedre valódi, élő pillangók kiengedését keresed, ezen az oldalon találod majd az ezzel kapcsolatos lehetőségeket.</p>
        <p className="body-copy">Az élő pillangó kiengedés, más néven pillangó elengedés, külön szolgáltatás. A Pillangó Élmény saját esküvői látványprodukciói mechanikus pillangókkal készülnek, nem élő állatokkal.</p>
        <p className="body-copy">Akár élő pillangót kerestek esküvőre, akár élő pillangók iránt érdeklődtök rendezvényre, itt találtok majd tájékoztatást erről a külön lehetőségről.</p>
        {partnerUrl ? (
          <Button variant="outline" asChild className="live-butterfly-cta">
            <a href={partnerUrl} target="_blank" rel="noopener noreferrer">Tovább a szolgáltató weboldalára <ArrowUpRight /></a>
          </Button>
        ) : (
          <p className="live-butterfly-notice" role="status">A szolgáltatással kapcsolatos információk hamarosan elérhetők.</p>
        )}
        <Link to="/" className="text-link">Vissza a mechanikus pillangóélményekhez</Link>
      </div>
    </main>
  );
}
