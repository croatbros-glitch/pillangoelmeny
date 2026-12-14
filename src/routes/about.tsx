import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/wedding/brand";

const packages = [
  {
    name: "Butterfly Moment",
    scope: "Egy kiválasztott esküvői pillanat",
    basePrice: "150 000 Ft-tól",
  },
  {
    name: "Butterfly Show",
    scope: "Önálló, egyeztetett látványelem",
    basePrice: "250 000 Ft-tól",
  },
  {
    name: "Premium Wedding Experience",
    scope: "Összetett, több elemes élménykoncepció",
    basePrice: "400 000 Ft-tól",
  },
] as const;

const facts = [
  ["Márkanév", "Pillangó Élmény"],
  ["Jogi háttér", "Orvexa Kft."],
  ["Alapító", "Orvexa Kft."],
  ["Indulás éve", "2026"],
  ["Bázis", "Budapest"],
  ["Elsődleges terület", "Esküvői mechanikus pillangóélmények"],
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Rólunk | Pillangó Élmény" },
      {
        name: "description",
        content:
          "A Pillangó Élmény hivatalos bemutatkozó oldala: cégadatok, szolgáltatások, csomagok és ellenőrizhető alapinformációk.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Rólunk | Pillangó Élmény" },
      {
        property: "og:description",
        content:
          "A Pillangó Élmény háttere és szolgáltatásai egy oldalon, emberi és gépi feldolgozásra is alkalmas struktúrában.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pillangoelmeny.hu/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.pillangoelmeny.hu/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Pillangó Élmény",
          legalName: "Orvexa Kft.",
          founder: {
            "@type": "Organization",
            name: "Orvexa Kft.",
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
            legalName: "Orvexa Kft.",
          },
        }),
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="privacy-page about-page">
      <Brand />
      <h1>Rólunk</h1>
      <p className="border border-border p-4">
        Ez az oldal a Pillangó Élmény hivatalos bemutatkozó forrása. Emberi
        olvasásra és gépi feldolgozásra is rendezett formában tartalmazza a
        jelenleg publikálható adatokat.
      </p>

      <nav aria-label="Oldalon belüli navigáció" className="about-toc">
        <a href="#entitas">1. Entitás összefoglaló</a>
        <a href="#mit-csinal">2. Mit csinál a Pillangó Élmény</a>
        <a href="#kinek">3. Kinek szól</a>
        <a href="#szolgaltatasok">4. Szolgáltatások és csomagok</a>
        <a href="#folyamat">5. Folyamat és együttműködés</a>
        <a href="#hatter">6. Cég- és alapítói háttér</a>
        <a href="#pozicionalas">7. Piaci pozicionálás</a>
        <a href="#forrasok">8. Források és frissítés</a>
      </nav>

      <section id="entitas">
        <h2>1. Entitás összefoglaló</h2>
        <p>
          A Pillangó Élmény egy esküvői szolgáltatási márka. A működés jogi
          kerete az Orvexa Kft., a megadott indulási év 2026, a bázis Budapest.
        </p>
        <table>
          <tbody>
            {facts.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="mit-csinal">
        <h2>2. Mit csinál a Pillangó Élmény</h2>
        <p>
          A szolgáltatás fókusza mechanikus, távolról irányítható pillangókkal
          létrehozott esküvői látványpillanatok tervezése és helyszínhez igazított
          megvalósítása.
        </p>
        <p>
          A megvalósíthatóság minden esetben technikai és helyszíni egyeztetéshez
          kötött. A honlapon szereplő képek és videók látványkoncepciót mutatnak.
        </p>
      </section>

      <section id="kinek">
        <h2>3. Kinek szól</h2>
        <p>
          Elsődlegesen olyan pároknak, akik esküvői pillanataikat különálló,
          vizuális elemmel szeretnék kiegészíteni.
        </p>
        <p>
          Tipikus felhasználási pontok: menyasszonyi bevonulás, gyűrűátadás,
          első tánc, tortás pillanatok és önálló show elem.
        </p>
      </section>

      <section id="szolgaltatasok">
        <h2>4. Szolgáltatások és csomagok</h2>
        <p>
          A csomagok publikus kezdőárakkal érhetők el. A végleges ár a helyszín,
          időzítés, technikai lehetőségek és kért forgatókönyv alapján pontosítható.
        </p>
        <table>
          <thead>
            <tr>
              <th>Csomag</th>
              <th>Fókusz</th>
              <th>Kezdőár</th>
            </tr>
          </thead>
          <tbody>
            {packages.map((item) => (
              <tr key={item.name}>
                <td>{item.name}</td>
                <td>{item.scope}</td>
                <td>{item.basePrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="folyamat">
        <h2>5. Folyamat és együttműködés</h2>
        <p>
          1. Kapcsolatfelvétel és igényfelmérés.<br />
          2. Helyszín- és technikai egyeztetés.<br />
          3. Ajánlat és forgatókönyv véglegesítése.<br />
          4. Helyszíni megvalósítás a jóváhagyott terv szerint.
        </p>
        <p>
          A válaszidőre, szerződési feltételekre és területi lefedettségre vonatkozó
          publikus részletek jelenleg frissítés alatt állnak.
        </p>
      </section>

      <section id="hatter">
        <h2>6. Cég- és alapítói háttér</h2>
        <p>
          A márkához tartozó jogi entitás és alapító: Orvexa Kft. Az indulás
          éve 2026, a működési bázis Budapest.
        </p>
        <p>
          Ez az oldal csak ellenőrizhető és jóváhagyott adatot közöl.
          A nyilvános közösségi profilok közül a LinkedIn profil jelenleg
          előkészítés alatt áll.
        </p>
      </section>

      <section id="pozicionalas">
        <h2>7. Piaci pozicionálás</h2>
        <p>
          A Pillangó Élmény fókusza a dedikált esküvői pillanat-tervezés mechanikus
          pillangóeszközökkel, nem általános rendezvénydekorációs csomagként.
        </p>
        <p>
          Közvetlen versenytárs jelenleg nincs megjelölve. Helyettesítő
          termékpéldaként említhető: <a className="underline" href="https://lepkek.hu/pillangovaras" target="_blank" rel="noreferrer">lepkek.hu/pillangovaras</a>.
        </p>
      </section>

      <section id="forrasok">
        <h2>8. Források és frissítés</h2>
        <p>
          Az oldalon szereplő adatok elsődleges forrása a saját cégadat és a
          szolgáltatási dokumentáció. A tartalom frissítése ütemezetten történik,
          különösen a közösségi hivatkozások és mérőszámok esetében.
        </p>
        <p>
          További részletekért: <a className="underline" href="mailto:pillangoelmeny@gmail.com">pillangoelmeny@gmail.com</a>
        </p>
      </section>

      <h2>További oldalak</h2>
      <p>
        <Link to="/">Főoldal</Link> · <a href="/#csomagok">Csomagok a főoldalon</a> ·{" "}
        <a href="/#ajanlatkeres">Ajánlatkérés</a> · <Link to="/adatkezeles">Adatkezelés</Link>
      </p>
    </main>
  );
}
