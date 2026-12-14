# SEO Admin beállítása

## 1. SQL futtatása

1. Nyisd meg a Supabase SQL Editorát.
2. Másold be és futtasd: `database/seo_checklists.sql`
3. Ellenőrizd, hogy a `public.seo_checklists` tábla létrejött.

## 2. Admin felhasználó létrehozása

1. Nyisd meg: Authentication > Users.
2. Kattints az `Add user` / `Invite user` gombra.
3. Adj meg egy saját admin e-mail címet és jelszót.
4. Igazold a felhasználót, ha a Supabase projekt ezt kéri.

## 3. Bejelentkezés

Nyisd meg:

```text
https://www.pillangoelmeny.hu/admin
```

Helyi fejlesztésben:

```text
http://localhost:3000/admin
```

## 4. Mentés

A checklist minden változása 500 ms után automatikusan mentődik a Supabase `seo_checklists` táblába.

A mentett adatok felhasználónként különülnek el:

- Ellenőrzött pontok
- Jegyzetek
- Ellenőrzött oldal URL-je

## 5. Biztonság

- Az admin oldal `noindex, nofollow, noarchive` metaadatot kapott.
- Nincs nyilvános admin link a főoldalon.
- A `seo_checklists` tábla RLS-sel csak a saját felhasználó adatait engedi olvasni és írni.
- Az új admin felhasználókat ne adj hozzá véletlenszerűen; csak Supabase Authentication alatt hozd létre.
