import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Heart, MapPin, Menu, Play, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Brand, ButterflyMark } from "@/components/wedding/brand";
import { QuoteForm } from "@/components/wedding/quote-form";
import { LiveButterflySection } from "@/components/wedding/live-butterfly-section";
import { trackConversion } from "@/lib/conversion";
import type { InquiryInput } from "@/lib/inquiry-schema";
import hero from "@/assets/wedding-hero.asset.json";
import detail from "@/assets/butterfly-detail.asset.json";
import dance from "@/assets/first-dance.asset.json";
import cake from "@/assets/wedding-cake.asset.json";

const media = {
  hero: "/img/SaveClip.App_640427234_18049301288502119_7284371469601906935_n.webp",
  wedding: "/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg",
  ring: "/img/Bionic_Butterfly_Drone_for_wedding_Ring_and_Events_rclink.avif",
  drone: "/img/drone.avif",
  videos: [
    "/vid/vid_01.mp4",
    "/vid/vid_02.mp4",
    "/vid/vid_03.mp4",
    "/vid/vid_04.mp4",
    "/vid/vid_05.mp4",
    "/vid/vid_06.mp4",
    "/vid/vid_07.mp4",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pillangók esküvőre – mechanikus pillangóshow | Pillangó Élmény" },
      { name: "description", content: "Repülő mechanikus pillangók esküvőre: különleges látvány bevonuláshoz, első tánchoz vagy pillangóshow-hoz. Személyre szabott ajánlat." },
      { name: "keywords", content: "esküvői pillangóshow, repülő pillangók esküvőre, mechanikus pillangó élmény, esküvői különleges pillanat" },
      { property: "og:title", content: "Pillangók esküvőre – mechanikus pillangóshow | Pillangó Élmény" },
      { property: "og:description", content: "Egyedi mechanikus pillangóélmények esküvőkre és különleges eseményekre Magyarországon." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pillangoelmeny.hu/" },
      { property: "og:image", content: "https://www.pillangoelmeny.hu/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.pillangoelmeny.hu/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Pillangó Élmény",
          url: "https://www.pillangoelmeny.hu/",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Esküvői mechanikus pillangóélmények",
          description: "Személyre szabott mechanikus pillangóélmények esküvőkre, helyszíni és technikai egyeztetéssel.",
          provider: { "@type": "Organization", name: "Pillangó Élmény", legalName: "Orvexa Technologies Kft.", url: "https://www.pillangoelmeny.hu/" },
          areaServed: { "@type": "Country", name: "Magyarország" },
          url: "https://www.pillangoelmeny.hu/",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Pillangó Élmény",
          legalName: "Orvexa Technologies Kft.",
          url: "https://www.pillangoelmeny.hu/",
          image: "https://www.pillangoelmeny.hu/img/sfLo2bFCO1AhAckfBW85sqZ1hpkJeRB7PuK3esgf.jpg",
          email: "pillangoelmeny@gmail.com",
          founder: { "@type": "Organization", name: "Orvexa Technologies Kft." },
          areaServed: { "@type": "Country", name: "Magyarország" },
          description: "Személyre szabott mechanikus pillangóélmények esküvőkre és különleges eseményekre Magyarországon.",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Esküvői csomagok",
            itemListElement: [
              {
                "@type": "Offer",
                name: "Butterfly Moment",
                priceCurrency: "HUF",
                priceSpecification: { "@type": "PriceSpecification", priceCurrency: "HUF", minPrice: 150000 },
              },
              {
                "@type": "Offer",
                name: "Butterfly Show",
                priceCurrency: "HUF",
                priceSpecification: { "@type": "PriceSpecification", priceCurrency: "HUF", minPrice: 250000 },
              },
              {
                "@type": "Offer",
                name: "Premium Wedding Experience",
                priceCurrency: "HUF",
                priceSpecification: { "@type": "PriceSpecification", priceCurrency: "HUF", minPrice: 400000 },
              },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

const navigation = [{ label: "Pillanatok", id: "pillanatok" }, { label: "Csomagok", id: "csomagok" }, { label: "Gyakori kérdések", id: "gyik" }];
const experiences = [
  { name: "Gyűrűátadás", image: media.ring, video: media.videos[4], description: "Egy apró részlet. Egy örök ígéret.", full: "A gyűrűátadás köré különleges vizuális pillanat tervezhető. A tényleges gyűrűszállítás nem alapfunkció: kizárólag külön technikai egyeztetés és megvalósíthatósági ellenőrzés után vállalható." },
  { name: "Menyasszonyi bevonulás", image: media.hero, video: media.videos[0], description: "Amikor minden tekintet rátok szegeződik.", full: "A bevonulás izgalmát finom, repülő pillangók kísérhetik. A tervezett útvonalat és a megvalósítás lehetőségeit a helyszínnel közösen egyeztetjük." },
  { name: "Első tánc", image: media.wedding, video: media.videos[2], description: "Egy tánc, amely csak a tiétek.", full: "Az első közös tánc romantikáját egy személyre szabott pillangós pillanat teheti még emlékezetesebbé. A zene, a tér és a technikai feltételek együtt alakítják az élményt." },
  { name: "Torta és ünnepi pillanatok", image: media.wedding, video: media.videos[3], description: "Édes pillanatok, egy csipetnyi varázslattal.", full: "A tortavágás vagy egy ünnepi köszöntő köré is tervezhetünk pillangóélményt. A produkció helyét és időzítését a terem adottságaihoz és az esküvő menetrendjéhez igazítjuk." },
  { name: "Pillangóshow", image: media.hero, video: media.videos[4], description: "Látvány, amelyre mindenki emlékezni fog.", full: "Egy különálló, egyeztetett látványpillanat az ünneplés során. A pillangók száma, a bemutató hossza és a koreográfia lehetőségei a rendelkezésre álló eszközöktől és a helyszíntől függenek." },
];

const faq = [
  ["Hogyan működnek a repülő pillangók?", "Távolról irányított, mechanikus pillangókról van szó, amelyek mozgó szárnyakkal teremtenek különleges látványt. A konkrét eszközök működését és a bemutató lehetőségeit az egyeztetés során ismertetjük."],
  ["Valódi pillangókról van szó?", "Nem. A produkcióban élethű, mechanikus pillangókat használunk, nem élő állatokat."],
  ["Beltéren és kültéren is használhatók?", "A lehetőségek a helyszíntől, az időjárástól és az eszközök technikai feltételeitől függenek. Minden bemutató előtt külön ellenőrizzük a megvalósíthatóságot; a kültéri használat nem automatikusan biztosított."],
  ["Mennyi ideig tart egy bemutató?", "Az időtartamot a választott élményhez és az esküvő menetrendjéhez igazítjuk. A pontos időkeretet a konzultáción, a technikai lehetőségek ismeretében egyeztetjük."],
  ["Hány pillangó vesz részt a produkcióban?", "A pillangók száma a választott koncepciótól, a helyszíntől és az aktuálisan rendelkezésre álló eszközöktől függ. A végleges ajánlatban rögzítjük a részleteket."],
  ["Előre egyeztethető a koreográfia?", "Igen, az elképzeléseiteket előre átbeszéljük. A megvalósítható mozgásokat és időzítést a helyszín adottságai és az eszközök képességei határozzák meg."],
  ["Mennyivel korábban kell foglalni?", "Érdemes már a helyszín és a dátum kiválasztása után érdeklődni. A rendelkezésre állást minden esetben egyedileg visszaigazoljuk; az ajánlatkérés önmagában nem jelent foglalást."],
];

const packages = [
  { name: "Butterfly Moment", tag: "Egyetlen, különleges pillanat", text: "Finom meglepetés az esküvőtök egyik legszebb mozzanatához.", price: "150 000 Ft-tól", use: "Bevonulás, gyűrűátadás vagy egy fő pillanat", notDefault: "A tényleges gyűrűszállítás nem alapértelmezett szolgáltatás.", items: ["Egy kiválasztott esküvői pillanat", "Személyes koncepcióegyeztetés", "Helyszínhez igazított megvalósítás"] },
  { name: "Butterfly Show", tag: "A figyelem középpontjában", text: "Összetettebb látványélmény, amely az ünneplés önálló fénypontja lehet.", price: "250 000 Ft-tól", use: "Önálló ünnepi show blokk", notDefault: "Kültéri megvalósítás kizárólag helyszíni és időjárási feltételvizsgálattal vállalható.", items: ["Egyedileg egyeztetett produkció", "Közösen tervezett időzítés", "Technikai lehetőségekhez igazított koreográfia"] },
  { name: "Premium Wedding Experience", tag: "A ti történetetekre hangolva", text: "Személyre szabott esküvői élmény több különleges pillanat összehangolásával.", price: "400 000 Ft-tól", use: "Több, egymásra épülő esküvői pillanat", notDefault: "A pontos tartalom és darabszám helyszín- és technikai egyeztetés után rögzíthető.", items: ["Egyedi esküvői élménykoncepció", "Több pillanat összehangolásának lehetősége"] },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("Kiemelt pillanatok");
  const [selected, setSelected] = useState<(typeof experiences)[number] | null>(null);
  const [experience, setExperience] = useState<InquiryInput["experience"]>("Még nem tudom");
  function quote(source: string, option?: InquiryInput["experience"]) { if (option) setExperience(option); trackConversion("cta_click", source); setMenuOpen(false); document.getElementById("ajanlatkeres")?.scrollIntoView({ behavior: "smooth" }); }
  const shown = category === "Kiemelt pillanatok" ? experiences.slice(0, 3) : category === "Összes élmény" ? experiences : experiences.filter((item) => item.name === category);
  return <>
    <header className="site-header"><Brand /><nav className="desktop-nav" aria-label="Fő navigáció">{navigation.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}<Link to="/about">Rólunk</Link><Button variant="wedding" onClick={() => quote("header")}>Ajánlatot kérek <ArrowUpRight /></Button></nav><Button className="md:hidden" variant="ghost" size="icon" aria-label={menuOpen ? "Menü bezárása" : "Menü megnyitása"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>{menuOpen && <nav className="mobile-nav" aria-label="Mobil navigáció">{navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<Link to="/about" onClick={() => setMenuOpen(false)}>Rólunk</Link><Button variant="wedding" onClick={() => quote("mobile-menu")}>Ajánlatot kérek <ArrowUpRight /></Button></nav>}</header>
    <main>
      <section className="hero" aria-label="Pillangó Élmény – esküvői pillangók"><video className="hero-image" autoPlay muted loop playsInline poster={media.hero} preload="metadata"><source src={media.videos[0]} type="video/mp4" /></video><div className="hero-content"><p className="eyebrow">Pillangó Élmény · Esküvői varázslat</p><h1>Varázsoljatok életre<br /><em>egy pillanatot.</em></h1><p className="hero-copy">Mechanikus repülő pillangók, amelyek különlegessé teszik<br className="hidden sm:block" /> az esküvőtök legszebb pillanatait.</p><div className="hero-actions"><Button variant="wedding" onClick={() => quote("hero")}>Ajánlatot kérek <ArrowUpRight /></Button><Button variant="heroLink" asChild><a href="#pillanatok"><span className="flex size-8 items-center justify-center rounded-full border border-hero-foreground/40"><Play className="size-3" /></span>Megnézem, hogyan működik</a></Button></div></div><div className="hero-foot"><span>Különleges esküvők. Felejthetetlen emlékek.</span><a href="#az-elmeny" aria-label="Tovább az élményhez"><span className="hidden sm:inline">Fedezzétek fel</span><ArrowDown className="size-4" /></a></div></section>
      <div className="trust-band"><span><Heart className="size-3 text-primary" /> Publikus kezdőárak</span><span><Sparkles className="size-3 text-primary" /> Előzetes helyszíni egyeztetés</span><span><MapPin className="size-3 text-primary" /> Jogi háttér: Orvexa Technologies Kft.</span></div>
      <section className="section" id="az-elmeny"><div className="intro-grid"><div><video className="intro-image" src={media.videos[6]} muted loop autoPlay playsInline preload="metadata" aria-label="Esküvői pillangóvarázslattal teli, elegáns helyszín" /></div><div className="intro-text"><p className="section-label">Több mint látvány</p><h2>Nem mindennapi látvány.<br /><em>Felejthetetlen élmény.</em></h2><p className="body-copy">Vannak pillanatok, amelyekre évekkel később is ugyanazzal a mosollyal gondoltok vissza. Egy meglepetés. Egy közös lélegzetvétel. Valami, amire senki sem számított.</p><p className="body-copy mt-4">Élethű, repülő mechanikus pillangóink ezt az érzést hozzák el az esküvőtökre. Finom szárnymozgás, különleges jelenlét, és egy látvány, amely a fotókon is tovább él.</p><p className="body-copy mt-4">Minden élményt hozzátok és a helyszín lehetőségeihez igazítunk. Mert a ti történetetekből csak egy van.</p><a href="#pillanatok" className="text-link mt-6">Találjátok meg a ti pillanatotokat <ArrowUpRight className="size-4" /></a></div></div></section>
      <section className="section bg-secondary/40" id="hogyan-mukodik"><div className="center-title"><p className="section-label">Az elképzeléstől az élményig</p><h2>Ti megálmodjátok.<br /><em>Mi életre keltjük.</em></h2></div><div className="steps">{[{ title: "Megtervezzük a pillanatot.", copy: "Megismerjük az elképzeléseiteket, és a helyszínnel egyeztetve megtaláljuk az élmény tökéletes helyét az esküvőtökben." }, { title: "Megérkeznek a pillangók.", copy: "Az előzetesen egyeztetett terv és a technikai feltételek alapján előkészítjük a helyszíni pillangóélményt." }, { title: "Megszületik az emlék.", copy: "Ti megélitek a pillanatot. A vendégeitek rácsodálkoznak. Az élmény pedig veletek marad, jóval az utolsó tánc után is." }].map((step, index) => <div className="step" key={step.title}><span className="step-number">0{index + 1}</span><h3>{step.title}</h3><p className="body-copy">{step.copy}</p></div>)}</div></section>
      <section className="section" id="pillanatok"><div className="section-heading"><div><p className="section-label">A ti napotok. A ti varázslatotok.</p><h2>Minden pillanatban<br /><em>ott lehet a különleges.</em></h2></div><Button variant="link" onClick={() => setCategory(category === "Összes élmény" ? "Kiemelt pillanatok" : "Összes élmény")}>{category === "Összes élmény" ? "Kiemelt pillanatok" : "Összes élmény"}<ArrowUpRight /></Button></div><div className="gallery-tabs" aria-label="Élménykategóriák">{["Kiemelt pillanatok", ...experiences.map((item) => item.name)].map((name) => <Button key={name} variant={category === name ? "categoryActive" : "category"} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</Button>)}</div><div className="gallery-grid">{shown.map((item) => <Button key={item.name} variant="ghost" className="experience-card" onClick={() => setSelected(item)}><div className="image-wrap">{["Első tánc", "Gyűrűátadás"].includes(item.name) ? <video src={item.video} poster={item.image} muted loop autoPlay playsInline preload="metadata" aria-label={`${item.name} – esküvői látványvideó`} /> : <img src={item.image} alt={`${item.name} – esküvői látványkoncepció`} loading="lazy" />}<span className="image-arrow"><ArrowUpRight /></span></div><h3>{item.name}</h3><p>{item.description}</p></Button>)}</div><p className="gallery-note">A képek és videók illusztratív látványkoncepciók. Minden produkció helyszíni és technikai egyeztetés alapján valósítható meg.</p></section>
      <section className="section bg-secondary/40" id="finoman-a-napotokba-szove"><div className="center-title"><p className="section-label">Finoman a napotokba szőve</p><h2>A nagy pillanatok.<br /><em>Egy kicsit másképp.</em></h2></div><div className="moments-grid">{experiences.map((item) => <div className="moment" key={item.name}><h3>{item.name}</h3><p className="body-copy">{item.description}</p></div>)}</div><p className="gallery-note text-center mt-8 text-[9px]">Az elképzelést a helyszín adottságaihoz és a technikai lehetőségekhez igazítjuk.</p></section>
      <section className="section" id="csomagok"><div className="center-title"><p className="section-label">Esküvői pillangóélmények, rátok szabva</p><h2>Melyik lesz<br /><em>a ti pillanatotok?</em></h2><p className="body-copy">Repülő mechanikus pillangók esküvőre: egy finom meglepetés vagy egy teljes élménykoncepció.<br />Minden csomagot személyre szabunk.</p></div><div className="packages">{packages.map((pack, index) => <article key={pack.name} className={`package ${index === 1 ? "featured" : ""}`}><p className="package-tag">{pack.tag}</p><ButterflyMark className="size-9 text-primary mt-3" /><h3>{pack.name}</h3><p className="body-copy">{pack.text}</p><ul>{pack.items.map((item) => <li key={item}><Check className="size-3 shrink-0 text-primary mt-0.5" />{item}</li>)}</ul><p className="package-note">Nem alapértelmezett: {pack.notDefault}</p><p className="package-price">{pack.price}</p><Button variant={index === 1 ? "wedding" : "outline"} onClick={() => quote(`package-${index}`, index === 0 ? "Butterfly Moment" : index === 1 ? "Butterfly Show" : "Premium Wedding Experience")}>Ajánlatot kérek <ArrowUpRight /></Button></article>)}</div><p className="gallery-note text-center">A csomagok pontos tartalmát és megvalósíthatóságát személyes egyeztetés után rögzítjük.</p></section>
      <section className="section bg-secondary/40" id="gyik"><div className="faq-layout"><div><p className="section-label">Jó tudni</p><h2>Kérdések,<br /><em>a varázslat előtt.</em></h2><p className="body-copy">Minden esküvő más. Szívesen átbeszéljük veletek a részleteket, hogy az élmény valóban a tiétek lehessen.</p><a className="text-link mt-5" href="mailto:pillangoelmeny@gmail.com">Kérdezzetek tőlünk <ArrowUpRight className="size-4" /></a></div><Accordion type="single" collapsible>{faq.map(([question, answer], index) => <AccordionItem key={index} value={`faq-${index}`}><AccordionTrigger className="text-[12px] py-5">{question}</AccordionTrigger><AccordionContent className="body-copy">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>
      <section className="section" id="ajanlatkeres"><div className="quote-layout"><div><p className="section-label">Kezdjük egy beszélgetéssel</p><h2>Meséljetek<br /><em>a nagy napotokról.</em></h2><p className="body-copy">Ti hozzátok az álmot. Mi segítünk megtalálni benne azt az egy különleges pillanatot. Írjatok nekünk, és kérjetek kötelezettségmentes ajánlatot.</p><div className="mt-8 border-t border-border pt-6"><p className="section-label">Inkább e-mailt írnátok?</p><a className="text-[12px]" href="mailto:pillangoelmeny@gmail.com">pillangoelmeny@gmail.com <ArrowUpRight className="inline size-3 ml-1" /></a><p className="body-copy mt-5">Esküvők és különleges események<br />Magyarországon, egyedi egyeztetéssel.</p></div></div><QuoteForm experience={experience} onExperienceChange={setExperience} /></div></section>
      <LiveButterflySection />
    </main>
    <footer className="site-footer"><div className="footer-top"><div><Brand /><p className="body-copy mt-5 max-w-64">Egy leheletnyi varázslat.<br />Egy életre szóló emlék.</p></div><div className="footer-links"><a href="#az-elmeny">Az élmény</a><a href="#pillanatok">Pillanatok</a><a href="#csomagok">Csomagok</a><a href="#ajanlatkeres">Kapcsolat</a><Link to="/about">Rólunk</Link><Link to="/adatkezeles">Adatkezelés</Link></div><a href="mailto:pillangoelmeny@gmail.com" className="text-[10px]">pillangoelmeny@gmail.com</a></div><div className="footer-bottom"><span>© 2026 Pillangó Élmény. Minden jog fenntartva.</span><span>Szeretettel megálmodva. Gondosan megtervezve.</span></div></footer>
    <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}><DialogContent className="max-w-2xl max-h-[90svh] overflow-y-auto">{selected && <>{["Első tánc", "Gyűrűátadás"].includes(selected.name) ? <video className="dialog-image" src={selected.video} poster={selected.image} muted loop autoPlay playsInline controls preload="metadata" aria-label={`${selected.name} – esküvői látványvideó`} /> : <img className="dialog-image" src={selected.image} alt={`${selected.name} – látványkoncepció`} />}<DialogTitle className="font-display text-3xl font-normal">{selected.name}</DialogTitle><DialogDescription className="body-copy">{selected.full}</DialogDescription><p className="text-[9px] text-muted-foreground">Illusztratív látványkoncepció, nem korábbi produkció felvétele.</p><Button variant="wedding" onClick={() => { setSelected(null); quote("gallery", "Még nem tudom"); }}>Ilyen pillanatot szeretnénk <ArrowRight /></Button></>}</DialogContent></Dialog>
  </>;
}
