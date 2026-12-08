import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inquirySchema, experienceOptions, type InquiryInput } from "@/lib/inquiry-schema";
import { submitInquiry } from "@/lib/inquiries.functions";
import { trackConversion } from "@/lib/conversion";

export function QuoteForm({ experience, onExperienceChange }: { experience: InquiryInput["experience"]; onExperienceChange: (value: InquiryInput["experience"]) => void }) {
  const submit = useServerFn(submitInquiry);
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "");
    const result = inquirySchema.safeParse({ name: value("name"), email: value("email"), phone: value("phone"), weddingDate: value("weddingDate"), venue: value("venue"), experience, guestCount: value("guestCount"), message: value("message"), consent: form.get("consent") === "on", website: value("website") });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Kérjük, ellenőrizd az adatokat."); return; }
    setError(""); setStatus("sending");
    try {
      const response = await submit({ data: result.data });
      if (!response.success) { setError(response.message); setStatus("idle"); return; }
      setStatus("success"); trackConversion("quote_submitted", experience);
    } catch { setError("A küldés nem sikerült. Kérjük, próbáld újra később."); setStatus("idle"); }
  }
  if (status === "success") return <div className="success-panel" role="status"><Check className="text-primary size-10" /><h3>Egy különleges pillanat első lépése.</h3><p className="body-copy">Köszönjük, ajánlatkérésedet elmentettük! Az egyeztetés során közösen átbeszéljük az elképzeléseiteket és a helyszín lehetőségeit.</p><Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>Új ajánlatkérés</Button></div>;
  return <form className="quote-form" onSubmit={onSubmit}>
    <div className="form-field"><label htmlFor="name">Név *</label><input id="name" name="name" autoComplete="name" placeholder="Teljes neved" required minLength={2} maxLength={100} /></div>
    <div className="form-field"><label htmlFor="email">E-mail cím *</label><input id="email" name="email" type="email" autoComplete="email" placeholder="nev@pelda.hu" required maxLength={254} /></div>
    <div className="form-field"><label htmlFor="phone">Telefonszám *</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+36" required minLength={7} maxLength={30} /></div>
    <div className="form-field"><label htmlFor="weddingDate">Esküvő dátuma</label><input id="weddingDate" name="weddingDate" type="date" /></div>
    <div className="form-field field-wide"><label htmlFor="venue">Esküvő helyszíne *</label><input id="venue" name="venue" placeholder="Helyszín vagy település" required minLength={2} maxLength={200} /></div>
    <div className="form-field"><label htmlFor="experience">Milyen élmény érdekel? *</label><select id="experience" name="experience" value={experience} onChange={(event) => { const option = experienceOptions.find((item) => item === event.target.value); if (option) onExperienceChange(option); }}>{experienceOptions.map((option) => <option key={option}>{option}</option>)}</select></div>
    <div className="form-field"><label htmlFor="guestCount">Várható vendégszám</label><input id="guestCount" name="guestCount" type="number" min="1" max="100000" placeholder="Pl. 80" /></div>
    <div className="form-field field-wide"><label htmlFor="message">Mesélj az elképzeléseitekről</label><textarea id="message" name="message" maxLength={3000} placeholder="Melyik pillanatot tennétek még különlegesebbé?" /></div>
    <div className="hidden" aria-hidden="true"><label htmlFor="website">Weboldal</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <label className="consent field-wide"><input type="checkbox" name="consent" required /><span>Elolvastam az <Link to="/adatkezeles" className="underline">adatkezelési tájékoztatót</Link>, és hozzájárulok, hogy az ajánlatkérésemhez megadott adataimat kapcsolatfelvétel céljából kezeljék. *</span></label>
    {error && <p className="form-error field-wide" role="alert">{error}</p>}
    <div className="field-wide flex flex-wrap items-center gap-4"><Button variant="wedding" type="submit" disabled={status === "sending"}>{status === "sending" ? <><Loader2 className="animate-spin" /> Küldés folyamatban…</> : <>Elküldöm az ajánlatkérést <ArrowUpRight /></>}</Button><span className="text-[9px] text-muted-foreground">Kötelezettségmentes, személyre szabott ajánlat.</span></div>
  </form>;
}