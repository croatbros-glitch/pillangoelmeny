# Mini SOP: Főoldal + Szolgáltatás/Csomag SEO (AI keresésre)

Ez a mini SOP az /about oldalon alkalmazott szemléletet viszi tovább a főoldalra és a csomag/szolgáltatás blokkokra.

## 0. Cél

- Embernek gyorsan érthető tartalom.
- Gépnek (Google, LLM-ek) egyértelmű, kinyerhető állítások.
- Ellenőrizhető, bizonyítható információk.

## 1. Főoldal SOP

### 1.1 Hero blokk

- Legyen 1 mondatos, konkrét kategóriaállítás: mit csinál a márka.
- Legyen 1 mondatos földrajzi hatókör: hol nyújtotok szolgáltatást.
- Legyen 1 primer CTA: ajánlatkérés.
- Kerüld a túl általános jelzőket, legyen konkrétum (eseménytípus, szolgáltatás típusa).

Minta:

"Mechanikus pillangóélmények esküvőkre, budapesti bázissal, országos egyeztetéssel."

### 1.2 Bizalomépítő sáv (trust band)

- 3-5 rövid, tényszerű állítás.
- Ne marketing-szlogen legyen, hanem ellenőrizhető vagy működési tény.

Példák:

- Publikus kezdőárak
- Előzetes helyszíni egyeztetés
- Jogi háttér: Orvexa Technologies Kft.

### 1.3 "Hogyan működik" szekció

- 3-4 lépés, sorrendben.
- Minden lépés 1 mondat + kimenet.
- Legyen benne: mi történik a lead után, mikor jön ajánlat, mire kell egyeztetés.

### 1.4 Kiemelt pillanatok szekció

- Minden blokkban legyen:
- Mi ez a pillanat
- Milyen feltételek mellett vállalható
- Mi a tipikus célja

- Kerüld a homályos ígéreteket.
- Jelezd a megvalósíthatósági feltételeket egyértelműen.

### 1.5 FAQ szekció

- Kérdésként fogalmazott H3/H4 címek.
- Rövid, direkt első mondat (BLUF: bottom-line-up-front).
- Szám, dátum, feltétel ahol lehet.

## 2. Csomag/Szolgáltatás SOP

### 2.1 Csomagkártya kötelező mezők

Minden csomagnál legyen:

- Csomagnév
- Kinek ajánlott
- Mi tartozik bele (3-5 pont)
- Mi nem alapértelmezett
- Kezdőár
- Következő lépés CTA

### 2.2 Árazási nyelv

- Használd a "Ft-tól" formát, ha egyedi árazás van.
- Egy mondatban írd le, mitől változik az ár.
- Legyen konzisztens pénznem és formátum.

Jelenlegi publikus kezdőárak:

- Butterfly Moment: 150 000 Ft-tól
- Butterfly Show: 250 000 Ft-tól
- Premium Wedding Experience: 400 000 Ft-tól

### 2.3 Összehasonlító mini táblázat

A csomagok fölé vagy alá tegyél mini összehasonlítót:

- Csomag
- Tipikus használat
- Kezdőár
- Egyeztetési igény

Ez AI és ember számára is gyorsan kinyerhető struktúra.

### 2.4 Helyettesítő alternatívák kezelése

- Ha nincs direkt versenytárs, ezt írd ki egyenesen.
- Adj 1-2 helyettesítő típust vagy példát.
- Maradj tényszerű, ne minősíts.

## 3. Strukturált adatok (schema)

### 3.1 Főoldal

- Organization
- ProfessionalService
- FAQPage

### 3.2 Csomagok

- OfferCatalog vagy Service + Offer elemek
- Ár: priceCurrency HUF, ár szöveg vagy tartomány

### 3.3 About kapcsolat

- Az /about legyen a canonical entity oldal.
- A főoldali és csomag oldali állítások ne mondjanak ellent az /about adatoknak.

## 4. Belső linkelés

A főoldalról legyen direkt link:

- /about
- /adatkezeles
- #csomagok
- #ajanlatkeres

Az /about oldalról visszalinkelés:

- /
- #csomagok
- #ajanlatkeres

## 5. Minőségellenőrző lista publikálás előtt

- Minden nagy állításnak van tényszerű alapja.
- Nincs pontatlan, túlzó vagy nem bizonyítható ígéret.
- A csomagárak egységesen jelennek meg minden blokkban.
- Van legalább 1 rövid összehasonlító táblázat.
- Van FAQ strukturált kérdésekkel.
- Van canonical és releváns OG meta.
- A schema JSON-LD szintaxisa hibamentes.

## 6. Havi frissítési rutin

- Ellenőrizd az árak és feltételek konzisztenciáját.
- Frissíts legalább 1 FAQ választ konkrétummal.
- Nézd át a Search Console lekérdezéseit és a top landing szekciókat.
- Frissítsd az /about és főoldal entitás-állításait, ha változott adat.

## 7. Implementációs térkép ebben a projektben

Várhatóan itt kell módosítani:

- src/routes/index.tsx
- src/routes/about.tsx
- src/styles.css
- public/sitemap.xml

Schema bővítésnél elsődleges célfájl:

- src/routes/index.tsx
