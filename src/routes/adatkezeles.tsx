import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/wedding/brand";
import { AnalyticsSettingsButton } from "@/components/analytics-consent";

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
      { property: "og:image", content: "https://www.pillangoelmeny.hu/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Adatkezelési tájékoztató | Pillangó Élmény" },
      { name: "twitter:description", content: "Tudnivalók az ajánlatkérés során megadott személyes adatokról." },
      { name: "twitter:image", content: "https://www.pillangoelmeny.hu/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.pillangoelmeny.hu/adatkezeles" }],
  }),
  component: Privacy,
});
function Privacy() {
  return (
    <main className="privacy-page">
      <Brand />
      <h1>Adatkezelési tájékoztató</h1>
      <p className="border border-border p-4">
        Ez a tájékoztató a Pillangó Élmény weboldalán történő ajánlatkéréshez és
        kapcsolatfelvételhez kapcsolódó adatkezelést ismerteti.
      </p>

      <h2>1. Az adatkezelő</h2>
      <p>
        Név: Orvexa Technologies Kft.<br />
        Székhely: 1116 Budapest, Sáfrány utca 40. 4. em. 49. ajtó<br />
        Adószám: 33065070-1-43<br />
        E-mail: <a className="underline" href="mailto:pillangoelmeny@gmail.com">pillangoelmeny@gmail.com</a>
      </p>

      <h2>2. Az ajánlatkérés adatai és célja</h2>
      <p>
        Az adatkezelés célja az ajánlatkérés fogadása és feldolgozása, a
        kapcsolatfelvétel, az elképzelések egyeztetése és személyre szabott ajánlat
        készítése. Az űrlapon a név, az e-mail-cím, a telefonszám, a helyszín és
        az érdeklődés tárgya kötelező. Az esküvő dátuma, a várható vendégszám és
        az üzenet megadása önkéntes. Kérjük, az üzenetben ne adj meg különleges
        személyes adatot, például egészségi állapotra vonatkozó információt.
      </p>
      <p>
        Az ajánlatkérés időpontját és a hozzájárulás tényét is rögzítjük. Az
        adatokat nem használjuk automatikusan hírlevél vagy hirdetés küldésére.
        A kötelező adatok nélkül az űrlapon keresztül nem tudsz ajánlatot kérni.
      </p>

      <h2>3. Jogalap és megőrzési idő</h2>
      <p>
        Az űrlapon megadott adatok kezelésének jogalapja a hozzájárulásod a GDPR
        6. cikk (1) bekezdés a) pontja szerint. A hozzájárulást bármikor
        visszavonhatod a fenti e-mail-címen; ez nem érinti a visszavonás előtti
        adatkezelés jogszerűségét.
      </p>
      <p>
        Ha nem jön létre szerződés, az ajánlatkérés adatait a beérkezéstől
        számított legfeljebb 12 hónapig kezeljük, illetve a hozzájárulás
        visszavonása esetén töröljük, kivéve, ha más jogalap vagy jogszabály
        további megőrzést ír elő. Szerződéskötés vagy jogszabály szerinti
        bizonylat keletkezése esetén egyes adatok más jogalapon és eltérő
        időtartamig is kezelhetők; erről szükség szerint külön tájékoztatunk.
      </p>

      <h2>4. Hozzáférés és szolgáltatók</h2>
      <p>
        Az ajánlatkéréseket Supabase-adatbázisban tároljuk; azokhoz az adatkezelő
        arra jogosult munkatársai és közreműködői férhetnek hozzá. Az űrlap a
        visszaélések korlátozására az e-mail-címet és a korábbi beküldések
        időpontját is figyelembe veszi.
      </p>
      <p>
        A weboldal működéséhez Vercel tárhelyszolgáltatást és Supabase
        adatbázis-szolgáltatást, az e-mailes kapcsolattartáshoz Gmailt használunk.
        A szolgáltatók a szolgáltatás jellegétől függően technikai és személyes
        adatokhoz férhetnek hozzá. A szerverek naplózhatnak technikai adatokat,
        például IP-címet, a kérés időpontját és a böngésző adatait a működés és
        biztonság érdekében.
      </p>
      <p>
        A Supabase-adatbázis tárolási régiója Nyugat-Európa (Írország).
        Az adatbázishoz EGT-n kívülről nem történik hozzáférés. A szolgáltatók
        esetleges EGT-n kívüli adattovábbításának részleteit és garanciáit
        külön ellenőrizzük.
      </p>

      <h2>5. Sütik és mérés</h2>
      <p>
        Ha a Google Analytics 4 mérés be van állítva, azt kizárólag az erre
        adott külön hozzájárulásod alapján használjuk (GDPR 6. cikk (1)
        bekezdés a) pont). A Google mérési sütiket és azonosítókat használhat
        az oldallátogatások és a sikeres ajánlatkérések számának mérésére.
        A méréshez nem küldjük el az űrlap adatait. A döntésedet a böngészőben
        tároljuk, és azt az alábbi gombbal bármikor módosíthatod;
        a visszavonás nem érinti a korábbi adatkezelés jogszerűségét. A Google
        adatkezeléséről a <a href="https://policies.google.com/privacy" className="underline" target="_blank" rel="noreferrer">Google adatvédelmi tájékoztatója</a> ad további információt.
        Az adminisztrátori bejelentkezés a munkamenet fenntartásához külön
        böngészőbeli tárolást használhat.
      </p>
      <AnalyticsSettingsButton />
      <p>
        A Google Analytics a hozzájárulás alapján mérési azonosítókat és
        eszközhasználati adatokat kezelhet; ez nem jelenti azt, hogy az adatok
        feltétlenül névtelenek. A weboldal a betűtípusokat a Google Fonts
        szolgáltatástól tölti be, amelyhez a böngésző közvetlenül kapcsolódik,
        így a szolgáltató technikai adatokat, például IP-címet kaphat.
      </p>
      <p>
        A Google Analytics adatmegőrzési beállításait és a Google, valamint a
        többi szolgáltató esetleges EGT-n kívüli adattovábbításának részleteit
        és garanciáit ellenőrizni kell; ezek a tájékoztató véglegesítéséhez
        szükségesek.
      </p>
      <p>
        A méréshez Consent Mode v2 állapotokat használunk. Elutasítás előtt a
        Google Analytics számára az adatokhoz és a tárhelyhez tartozó hozzájárulás
        alapértelmezetten megtagadott, és csak cookieless mérési jelzések történhetnek.
        Elfogadás után az elemzési tárolás engedélyezett. A módosítás bármikor
        elvégezhető az alábbi gombbal.
      </p>

      <h2>6. Az érintettek jogai</h2>
      <p>
        Kérhetsz hozzáférést a személyes adataidhoz, azok helyesbítését,
        törlését vagy az adatkezelés korlátozását. A jogszabályi feltételek
        teljesülése esetén jogosult lehetsz adathordozhatóságra, illetve jogos
        érdeken alapuló adatkezelés ellen tiltakozhatsz. A hozzájárulásodat
        bármikor visszavonhatod. Kérelmedet a fenti e-mail-címre küldheted;
        arra indokolatlan késedelem nélkül, főszabály szerint egy hónapon belül
        válaszolunk. Ez a határidő a GDPR feltételei szerint meghosszabbítható.
      </p>

      <h2>7. Panasz és jogorvoslat</h2>
      <p>
        Panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál
        (1055 Budapest, Falk Miksa utca 9–11.; <a href="https://www.naih.hu" className="underline" target="_blank" rel="noreferrer">www.naih.hu</a>),
        és bírósághoz is fordulhatsz.
      </p>
      <Link to="/" className="text-link mt-8">Vissza a főoldalra →</Link>
    </main>
  );
}