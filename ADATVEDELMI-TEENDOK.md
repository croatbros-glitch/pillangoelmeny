# Adatvédelmi ellenőrzőlista az élesítéshez

Ez a dokumentum operatív segítség, nem minősül jogi megfelelőségi igazolásnak. A pontok elvégzése és a tényleges szolgáltatói feltételek áttekintése után az adatkezelési tájékoztatót is véglegesíteni kell.

## Szolgáltatók és adattovábbítás

- A tulajdonos tájékoztatása szerint a Supabase adatbázis régiója West EU (Írország), és az adatbázishoz nincs EGT-n kívüli hozzáférés. Ellenőrizni kell még a szerződésre érvényes adatfeldolgozási feltételeket, alfeldolgozókat, mentések és támogatás helyét, valamint a szolgáltatók esetleges EGT-n kívüli adattovábbításának jogalapját és garanciáit. Az adatbázis régiója önmagában nem bizonyítja, hogy minden feldolgozás az EGT-ben történik.
- A Google Analytics, a Google Fonts és a Gmail, valamint a Vercel esetében is ellenőrizd a tényleges szerződő szolgáltatót, adatfeldolgozási feltételeket, megőrzést, alfeldolgozókat és az esetleges adattovábbítási garanciákat. Ne feltételezd a tanúsítás vagy a szerződési feltételek érvényességét ellenőrzés nélkül.
- A tájékoztatóban rögzítsd az ellenőrzött címzetteket, országokat, garanciákat és hozzáférésük módját. A Google Fonts már az oldal betöltésekor külső kapcsolatot hoz létre.
- Hivatkozások: https://supabase.com/legal/customer-resources/data-processing-addendum és https://support.google.com/analytics/answer/12017362 és https://support.google.com/analytics/answer/7667196

## Ajánlatkérések törlése

- Az aktuális tájékoztató a szerződéssé nem váló ajánlatkérésekre legfeljebb 12 hónapot ír. A rendszer jelenleg nem töröl automatikusan, és nem tárolja, létrejött-e szerződés. **Ne állíts be ellenőrzés nélküli tömeges törlést.**
- Jelölj ki felelőst, aki rendszeresen, legalább havonta áttekinti az esedékes tételeket és a külön beérkező törlési kérelmeket; ellenőrzi a megőrzés jogalapját, majd az arra jogosultak bevonásával törli az érintett adatokat a megfelelő rendszerekből. Mérlegelni kell az e-maileket, exportokat és mentéseket is; a mentésekre vonatkozó tényleges korlátokat külön fel kell tárni. Rögzíts csak a végrehajtás igazolásához szükséges minimális információt, ne az ajánlatkérés tartalmát.
- Hosszú távú automatizáláshoz Lovable-lel kell adatbázis-módosítást és biztonságos, hozzáférés-korlátozott kezelési folyamatot terveztetni. Tisztázni kell a szerződéses státuszt, különböző megőrzési jogalapokat, mentéseket, hibakezelést és az érintetti törlési kérelmeket, mielőtt bármilyen ütemezett törlés elindul.

## Google Analytics és hozzájárulás

- Az élesítés előtt végezd el az [analitikai útmutató](ANALYTICS-SETUP.md) GA4-fiókra vonatkozó beállításait; különösen az automatikus űrlapmérést és a hirdetési funkciókat ellenőrizd.
- A Google megőrzési beállítását a tényleges beállítás szerint kell dokumentálni; a standard összesített jelentésekre más szabályok is vonatkozhatnak.
- Ellenőrizd valós böngészőben az elfogadást, elutasítást, visszavonást és több nyitott fület; a már elküldött adatokat a visszavonás önmagában nem törli. Ellenőrizd a sikertelen és sikeres űrlapbeküldést is tesztadatokkal, majd azokat távolítsd el.
- Az üzemeltetési és jogi hiányosságok tisztázásáig az analitikai integrációt ne tekintsd véglegesnek.