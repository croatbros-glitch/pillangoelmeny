import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/wedding/brand";

const packages = [
  {
    name: "Butterfly Moment",
    scope: "Egy kiválasztott esküvői pillanat",
    use: "Bevonulás, gyűrűátadás vagy egy fő pillanat",
    basePrice: "150 000 Ft-tól",
  },
  {
    name: "Butterfly Show",
    scope: "Önálló, egyeztetett látványelem",
    use: "Önálló ünnepi show blokk",
    basePrice: "250 000 Ft-tól",
  },
  {
    name: "Premium Wedding Experience",
    scope: "Összetett, több elemes élménykoncepció",
    use: "Több, egymásra épülő esküvői pillanat",
    basePrice: "400 000 Ft-tól",
  },
] as const;

const facts = [
  ["Márkanév", "Pillangó Élmény"],
  ["Jogi háttér és alapító", "Orvexa Technologies Kft."],
  ["Indulás éve", "2026"],
  ["Bázis", "Budapest"],
  ["Elsődleges terület", "Esküvői mechanikus pillangóélmények"],
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Rólunk | Pillangó Élmény" },
      { name: "description", content: "Ismerjétek meg a Pillangó Élmény koncepcióját és azt, hogyan tervezünk személyre szabott mechanikus pillangóélményeket esküvőkre." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Rólunk | Pillangó Élmény" },
      { property: "og:description", content: "Ismerjétek meg a Pillangó Élmény koncepcióját és közös tervezési folyamatunkat." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pillangoelmeny.hu/about" },
      { property: "og:image", content: "https://www.pillangoelmeny.hu/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Rólunk | Pillangó Élmény" },
      { name: "twitter:description", content: "Ismerjétek meg a Pillangó Élmény koncepcióját és közös tervezési folyamatunkat." },
      { name: "twitter:image", content: "https://www.pillangoelmeny.hu/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.pillangoelmeny.hu/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Pillangó Élmény",
          legalName: "Orvexa Technologies Kft.",
          founder: {
            "@type": "Organization",
            name: "Orvexa Technologies Kft.",
          },
          foundingDate: "2026",
          url: "https://www.pillangoelmeny.hu/",
          description:
            "Mechanikus pillangóélmények esküvőkre, helyszínspecifikus egyeztetéssel.",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Budapest",
            addressCountry: "HU",
          },
          areaServed: {
            "@type": "Country",
            name: "Magyarország",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "Rólunk",
          url: "https://www.pillangoelmeny.hu/about",
          isPartOf: {
            "@type": "WebSite",
            name: "Pillangó Élmény",
            url: "https://www.pillangoelmeny.hu/",
          },
          about: {
            "@type": "Organization",
            name: "Pillangó Élmény",
            legalName: "Orvexa Technologies Kft.",
          },
        }),
      },
    ],
  }),
  component: About,
});

// Editorial placeholders: add the owner's approved origin story and personal
// introduction here only after the underlying details have been provided.
function About() {
  return (
    <main className="privacy-page about-page">
      <Brand />
      <h1>Egy különleges ötletből született élmény.</h1>
      <p>
        Vannak pillanatok, amelyek megérdemlik, hogy igazán a tietek legyenek.
        A Pillangó Élmény azért született, hogy az esküvőtök egy-egy mozzanatát
        személyre szabott, finom látvánnyal egészíthessétek ki.
      </p>
      <section id="mit-csinal">
        <h2>A koncepció</h2>
        <p>
          Távolról irányítható, mechanikus pillangókkal tervezünk esküvői
          látványpillanatokat. Nem élő állatokról van szó: a mozgó szárnyú
          eszközök a helyszín és az elképzeléseitek szerint kelhetnek életre.
        </p>
        <p>
          Bevonulás, gyűrűátadás, első tánc, tortás pillanat vagy önálló show:
          együtt keressük meg azt a részletet, amely a ti napotokhoz illik.
          A tényleges gyűrűszállítás nem alapfunkció, külön technikai egyeztetést
          és megvalósíthatósági ellenőrzést igényel.
        </p>
      </section>
      <section id="kinek">
        <h2>Egy pillanat, amely rólatok szól</h2>
        <p>
          Olyan pároknak szeretnénk különleges élményt adni, akik egy személyes,
          vizuális meglepetéssel tennék emlékezetessé az ünneplést. A célunk,
          hogy a látvány természetesen illeszkedjen az esküvőtök hangulatához.
        </p>
      </section>
      <section id="folyamat">
        <h2>Így dolgozunk együtt</h2>
        <p>
          Először meghallgatjuk az elképzeléseiteket, majd átbeszéljük a helyszín,
          az időzítés és az eszközök lehetőségeit. Ezek alapján pontosítjuk az
          ajánlatot és a forgatókönyvet, és a jóváhagyott terv szerint készülünk
          a megvalósításra.
        </p>
        <p>
          Minden produkció helyszíni és technikai egyeztetést igényel; a kültéri
          használat az időjárástól és a helyszín adottságaitól is függ. A weboldal
          képei és videói illusztratív látványkoncepciók.
        </p>
      </section>
      <section id="szolgaltatasok">
        <h2>Válasszatok kiindulópontot</h2>
        <p>A csomagok kezdőárak; a végleges ajánlatot egyedi egyeztetés alapján készítjük el. Minden csomaghoz helyszíni és technikai egyeztetés szükséges.</p>
        <div className="about-table-wrap">
          <table>
            <thead><tr><th>Csomag</th><th>Fókusz és tipikus használat</th><th>Kezdőár</th></tr></thead>
            <tbody>{packages.map((item) => <tr key={item.name}><td>{item.name}</td><td>{item.scope}<br />{item.use}</td><td>{item.basePrice}</td></tr>)}</tbody>
          </table>
        </div>
        <p><a className="text-link mt-6" href="/#csomagok">Csomagok megtekintése</a> · <a className="text-link" href="/#ajanlatkeres">Ajánlatot kérek</a></p>
      </section>
      <section id="hatter">
        <h2>A Pillangó Élmény háttere</h2>
        <p>A Pillangó Élmény esküvői szolgáltatási márka. 2026-ban indult, budapesti bázissal; jogi háttere és alapítója az Orvexa Technologies Kft.</p>
        <div className="about-table-wrap"><table><tbody>{facts.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
      </section>
      <p><Link to="/">Főoldal</Link> · <Link to="/adatkezeles">Adatkezelés</Link> · <a className="underline" href="mailto:pillangoelmeny@gmail.com">pillangoelmeny@gmail.com</a></p>
    </main>
  );
}
