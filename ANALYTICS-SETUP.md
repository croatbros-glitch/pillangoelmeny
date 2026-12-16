# Bing és Google Analytics beállítása

## Bing Webmaster Tools

1. A https://www.bing.com/webmasters/ oldalon jelentkezz be.
2. Válaszd az importálást a Google Search Console-ból, és engedélyezd a hozzáférést.
3. Válaszd ki az igazolt pillangoelmeny.hu tulajdont. Ellenőrizd a Bingben, hogy a webhely igazolása sikeres.
4. A Sitemaps menüben ellenőrizd, hogy a https://www.pillangoelmeny.hu/sitemap.xml szerepel-e; ha nem, küldd be.

## Google Analytics 4

1. Hozz létre GA4-tulajdont és webes adatfolyamot a https://www.pillangoelmeny.hu/ címhez.
2. A webhely alapértelmezett mérési azonosítója `G-90YLZDZ7YC`. A telepítési környezetben a `VITE_GA4_MEASUREMENT_ID` változóval felülírható; hiányzó vagy üres érték esetén az alapértelmezett azonosító marad aktív. Kikapcsoláshoz állítsd az értéket `off`-ra. A módosításhoz új build és telepítés szükséges. A mérési azonosító nyilvános, nem titkos kulcs.
3. A GA4 adatfolyamában kapcsold ki a továbbfejlesztett mérés eseményeit és minden automatikus űrlap-, URL- vagy felhasználói adatgyűjtést, valamint a hirdetési/perszonalizációs integrációkat. Az oldal maga küld oldalmegtekintést és `generate_lead` eseményt, kizárólag elfogadás után.
4. Ha az esemény megjelent a GA4-ben, az Adminisztrálás / Események alatt jelöld a `generate_lead` eseményt kulcseseményként. A teszteléshez használható a Valós idejű jelentés vagy a DebugView.
5. Teszteld az elutasítást, elfogadást, visszavonást, illetve egy sikeres és egy sikertelen ajánlatkérést. Ne használj éles személyes adatot a tesztben. A visszavonás a korábban elküldött adatokat nem törli a Google rendszeréből.
6. Az Adminisztrálás / Adatbeállítások / Adatmegőrzés alatt ellenőrizd az eseményadatok megőrzési idejét és az „Új felhasználói tevékenység esetén visszaállítás” kapcsolót. A Google szerint ez a beállítás nem minden összesített standard jelentésre vonatkozik. A tényleges beállításokat a tájékoztatóban is pontosítani kell.

## Consent Mode v2

A webhelyben fejlett (advanced) Consent Mode v2 működik a saját hozzájárulási bannerhez csatlakoztatva. A Google tag minden nyilvános oldalon betöltődik, de induláskor az `ad_storage`, `ad_user_data`, `ad_personalization` és `analytics_storage` állapotok megtagadtottak. Elfogadáskor és elutasításkor a banner `consent/update` parancsot küld; elutasításkor nem állítunk Analytics-sütiket, és az adatredukció engedélyezett. A választás az elsődleges tárolóban (`pillango:analytics-consent`) marad, és az adatkezelési oldalon módosítható.

A hibás, nem üres azonosító esetén az analitika inaktív. A mért konverziók száma a hozzájárulás miatt nem egyezik feltétlenül az összes beérkezett ajánlatkéréssel. Élesítés előtt ellenőrizni kell a Google-szerződéses feltételeket, az adattovábbítást, az adatmegőrzést és az adatkezelési tájékoztatót.