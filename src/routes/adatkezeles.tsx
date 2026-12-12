import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/wedding/brand";

export const Route = createFileRoute("/adatkezeles")({
  head: () => ({
    meta: [
      { title: "Adatkezelési tájékoztató | Pillangó Élmény" },
      { name: "description", content: "A Pillangó Élmény ajánlatkéréséhez kapcsolódó személyes adatok kezelése és az érintettek jogai." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Adatkezelési tájékoztató | Pillangó Élmény" },
      { property: "og:description", content: "Tudnivalók az ajánlatkérés során megadott személyes adatokról." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pillangoelmeny.hu/adatkezeles" },
    ],
    links: [{ rel: "canonical", href: "https://www.pillangoelmeny.hu/adatkezeles" }],
  }),
  component: Privacy,
});
function Privacy() {
  return <main className="privacy-page"><Brand /><h1>Adatkezelési tájékoztató</h1><p className="border border-border p-4">Ez a tájékoztató az ajánlatkéréshez kapcsolódó személyes adatok kezelését, célját és az érintettek jogait ismerteti.</p><h2>Kapcsolat</h2><p>Adatkezelési kérdéssel és kérelmekkel a <a className="underline" href="mailto:pillangoelmeny@gmail.com">pillangoelmeny@gmail.com</a> címen fordulhatsz hozzánk.</p><h2>Az adatkezelés célja</h2><p>Az ajánlatkérés feldolgozása, kapcsolatfelvétel, a tervezett esküvői élmény egyeztetése és személyre szabott ajánlat készítése. A megadott adatokat nem használjuk automatikusan hírlevélküldésre.</p><h2>Kezelt adatok és jogalap</h2><p>Név, e-mail cím, telefonszám, valamint az önként megadott esküvői dátum, helyszín, választott élmény, vendégszám és üzenet. Az adatkezelés az ajánlatkérő hozzájárulásán alapul, a GDPR 6. cikk (1) bekezdés a) pontja szerint. A hozzájárulás visszavonható.</p><h2>Tárolás és hozzáférés</h2><p>Az ajánlatkéréseket a saját Supabase adatbázisban tároljuk. Más látogatók nem férhetnek hozzájuk. Az adatfeldolgozói feltételeket, az adattárolás helyét, az esetleges adattovábbítást és a megőrzés pontos időtartamát az indulás előtt véglegesítjük.</p><h2>Az érintettek jogai</h2><p>Kérhető hozzáférés, helyesbítés, törlés, az adatkezelés korlátozása és – ahol alkalmazható – adathordozhatóság. A hozzájárulás visszavonása nem érinti a korábbi adatkezelés jogszerűségét. Panasz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál tehető: <a href="https://www.naih.hu" className="underline" target="_blank" rel="noreferrer">www.naih.hu</a>.</p><h2>Sütik és mérés</h2><p>Az oldal jelenlegi változata nem használ hirdetési vagy külső analitikai szolgáltatást. Ha később ilyen mérés kerül bevezetésre, a tájékoztatót és a szükséges hozzájárulási beállításokat előzetesen frissítjük.</p><Link to="/" className="text-link mt-8">Vissza a főoldalra →</Link></main>;
}