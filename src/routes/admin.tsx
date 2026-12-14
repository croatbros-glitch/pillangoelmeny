import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, ChevronDown, LockKeyhole, LogOut, RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { title: "SEO Admin | Pillangó Élmény" },
    ],
  }),
  component: Admin,
});

type ChecklistItem = { id: string; label: string; detail?: string };
type ChecklistCategory = { id: string; number: string; title: string; description: string; items: ChecklistItem[] };

type SavedProgress = {
  url: string;
  checked: string[];
  notes: Record<string, string>;
};

const STORAGE_KEY = "pillangoelmeny-ai-search-checklist-v1";

const categories: ChecklistCategory[] = [
  {
    id: "on-page",
    number: "01",
    title: "Page components",
    description: "The building blocks AI extracts and cites.",
    items: [
      { id: "comparison-tables", label: "Comparison tables" },
      { id: "key-takeaways", label: "Key takeaways" },
      { id: "faq-section", label: "FAQ section" },
      { id: "faq-specific-numbers", label: "FAQ: specific numbers" },
      { id: "faq-dates", label: "FAQ: dates" },
      { id: "faq-facts", label: "FAQ: facts" },
      { id: "faq-no-vague-claims", label: "FAQ: no vague or biased claims" },
      { id: "short-paragraphs", label: "Short, easily digestible paragraphs" },
      { id: "customer-reviews", label: "Customer reviews with direct quotes" },
      { id: "bullet-points", label: "Bullet points" },
      { id: "unique-images", label: "Screenshots and/or unique images" },
      { id: "first-hand-review", label: "An actual, first-hand review" },
      { id: "multimedia", label: "Multimedia" },
      { id: "social-profiles", label: "Links to social profiles", detail: "Signals E-E-A-T." },
      { id: "author-profiles", label: "Author profiles", detail: "Signals E-E-A-T." },
    ],
  },
  {
    id: "differentiation",
    number: "02",
    title: "Unique information",
    description: "Generic pages do not get cited. Add information only you have.",
    items: [
      { id: "used-screenshots", label: "Screenshots of the products actually being used" },
      { id: "first-party-data", label: "First-party / proprietary data" },
      { id: "testimonials", label: "Customer testimonials" },
      { id: "video", label: "Video" },
      { id: "original-research", label: "Original research and surveys" },
      { id: "expert-interviews", label: "Named expert interviews" },
      { id: "first-hand-experience", label: "First-hand experience and case-specific analysis" },
      { id: "contrarian-positions", label: "Contrarian, evidence-backed positions" },
      { id: "interactive-tools", label: "Interactive tools and standalone resources" },
      { id: "proprietary-framework", label: "Named, proprietary frameworks", detail: "Give the framework a recognisable brand name." },
    ],
  },
  {
    id: "copy",
    number: "03",
    title: "How the copy reads",
    description: "Structure every page so a machine can lift a clear answer from it.",
    items: [
      { id: "question-headers", label: "Question-based headers" },
      { id: "bluf", label: "Bottom-line-up-front", detail: "Give the direct answer up top." },
      { id: "extractable-passages", label: "Extractable passages", detail: "Every answer should stand alone." },
      { id: "short-focused-paragraphs", label: "Content broken into short, focused paragraphs" },
      { id: "citable-facts", label: "Citable facts with sources" },
      { id: "h2-islands", label: "Every H2 is a self-contained island" },
      { id: "entity-rich", label: "Entity-rich writing", detail: "Name brands, products, people, places and specific concepts." },
    ],
  },
  {
    id: "craft",
    number: "04",
    title: "Writing mechanics",
    description: "Sentence-level habits that make content easy to parse and quote.",
    items: [
      { id: "short-sentences", label: "Every sentence is short, simple and easy to understand" },
      { id: "semantic-triples", label: "Content uses semantic triples", detail: "Subject → Predicate → Object." },
      { id: "infographics", label: "Images and infographics are present" },
      { id: "free-tools", label: "Free tools and interactive components are present" },
      { id: "youtube-video", label: "An embedded YouTube video is present" },
    ],
  },
  {
    id: "freshness",
    number: "05",
    title: "Recency check",
    description: "Updated in the last 30 days? Refresh it before it decays.",
    items: [
      { id: "updated-30-days", label: "Updated within the last 30 days" },
      { id: "information-refreshed", label: "Information refreshed" },
      { id: "examples-refreshed", label: "Examples refreshed" },
      { id: "current-data", label: "Current data in place" },
    ],
  },
  {
    id: "query-fanout",
    number: "06",
    title: "Query fan-out",
    description: "Cover every intent bucket so the page answers follow-up questions.",
    items: [
      { id: "core-direct-answer", label: "Core intent: direct answer within the first 100–150 words" },
      { id: "core-audience", label: "Core intent: obvious who the page is for" },
      { id: "core-topic", label: "Core intent: core topic defined in plain language" },
      { id: "core-qualifier", label: "Core intent: qualifier explained in context" },
      { id: "core-conclusion", label: "Core intent: clear summary, recommendation or conclusion" },
      { id: "related-links", label: "Related topics: adjacent topics linked or covered" },
      { id: "related-next", label: "Related topics: what else is needed before deciding?" },
      { id: "related-context", label: "Related topics: definitions, examples or context included" },
      { id: "implicit-cost", label: "Implicit: cost, pricing or budget explained" },
      { id: "implicit-timeline", label: "Implicit: timeline or delivery time explained" },
      { id: "implicit-effort", label: "Implicit: difficulty, effort or resources explained" },
      { id: "implicit-risks", label: "Implicit: risks, limitations or mistakes explained" },
      { id: "implicit-next-action", label: "Implicit: what happens after taking action?" },
      { id: "implicit-before-choice", label: "Implicit: what should be known before choosing?" },
      { id: "compare-alternative", label: "Comparative: alternatives are clearly compared" },
      { id: "compare-table", label: "Comparative: comparison table or structured comparison" },
      { id: "compare-pros-cons", label: "Comparative: pros and cons for each option" },
      { id: "compare-names", label: "Comparative: competitors or substitute approaches named" },
      { id: "compare-fit", label: "Comparative: explains when each option is the better fit" },
      { id: "compare-no-absolute", label: "Comparative: avoids claiming one option is best for everyone" },
      { id: "fresh-visible-date", label: "Recency: visible last-updated date" },
      { id: "fresh-current-year", label: "Recency: current year referenced where relevant" },
      { id: "fresh-current-info", label: "Recency: pricing, features and availability kept current" },
      { id: "fresh-change-log", label: "Recency: explains what changed since the last update" },
      { id: "context-audience", label: "Context: explains who the recommendation is best for" },
      { id: "context-use-cases", label: "Context: use-case sections for different audiences" },
      { id: "context-variables", label: "Context: answer varies by budget, size, location or goal" },
      { id: "context-best-for", label: "Context: best-for labels where relevant" },
      { id: "context-no-one-size", label: "Context: avoids a one-size-fits-all answer" },
      { id: "next-action", label: "Next steps: reader knows what to do after reading" },
      { id: "next-framework", label: "Next steps: clear decision framework included" },
      { id: "next-follow-ups", label: "Next steps: follow-up questions answered" },
      { id: "next-faq", label: "Next steps: FAQ covers post-decision questions" },
      { id: "next-deeper", label: "Next steps: links to deeper resources" },
      { id: "next-search-need", label: "Next steps: reduces the need to run another search" },
      { id: "trust-citations", label: "Evidence: reputable sources cited for factual claims" },
      { id: "trust-experience", label: "Evidence: original experience and examples included" },
      { id: "trust-evidence", label: "Evidence: case studies, screenshots, data or quotes included" },
      { id: "trust-method", label: "Evidence: recommendations and selection criteria explained" },
      { id: "trust-expertise", label: "Evidence: author, reviewer or company expertise shown" },
    ],
  },
];

function loadSaved(): SavedProgress {
  if (typeof window === "undefined") return { url: "https://www.pillangoelmeny.hu/", checked: [], notes: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return {
      url: typeof saved.url === "string" ? saved.url : "https://www.pillangoelmeny.hu/",
      checked: Array.isArray(saved.checked) ? saved.checked : [],
      notes: saved.notes && typeof saved.notes === "object" ? saved.notes : {},
    };
  } catch {
    return { url: "https://www.pillangoelmeny.hu/", checked: [], notes: {} };
  }
}

function Admin() {
  const [session, setSession] = useState<Awaited<ReturnType<typeof supabase.auth.getSession>>["data"]["session"]>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [saved, setSaved] = useState<SavedProgress>(loadSaved);
  const [loadedForUser, setLoadedForUser] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [search, setSearch] = useState("");
  const [openCategories, setOpenCategories] = useState<string[]>(categories.map((category) => category.id));

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });
    return () => subscription.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    }
  }, [saved]);

  const allItems = useMemo(() => categories.flatMap((category) => category.items), []);
  const completed = saved.checked.length;
  const progress = allItems.length ? Math.round((completed / allItems.length) * 100) : 0;

  const visibleCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return categories;
    return categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) =>
          `${item.label} ${item.detail ?? ""}`.toLowerCase().includes(query),
        ),
      }))
      .filter((category) => category.items.length > 0);
  }, [search]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  function toggleItem(id: string) {
    setSaved((current) => ({
      ...current,
      checked: current.checked.includes(id)
        ? current.checked.filter((itemId) => itemId !== id)
        : [...current.checked, id],
    }));
  }

  function resetChecklist() {
    setSaved((current) => ({ ...current, checked: [], notes: {} }));
  }

  useEffect(() => {
    if (!session) {
      setLoadedForUser(null);
      return;
    }

    let cancelled = false;
    supabase
      .from("seo_checklists")
      .select("audit_url, checked, notes")
      .eq("user_id", session.user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          setSaveError(error.message);
          setLoadedForUser(session.user.id);
          return;
        }
        if (data) {
          setSaved({
            url: data.audit_url,
            checked: data.checked ?? [],
            notes: data.notes && typeof data.notes === "object" && !Array.isArray(data.notes)
              ? data.notes as Record<string, string>
              : {},
          });
        }
        setLoadedForUser(session.user.id);
      });

    return () => {
      cancelled = true;
    };
  }, [session]);

  useEffect(() => {
    if (!session || loadedForUser !== session.user.id) return;

    setSaving(true);
    setSaveError("");
    const timeout = window.setTimeout(async () => {
      const { error } = await supabase.from("seo_checklists").upsert({
        user_id: session.user.id,
        audit_url: saved.url,
        checked: saved.checked,
        notes: saved.notes,
      }, { onConflict: "user_id" });
      setSaving(false);
      if (error) setSaveError(error.message);
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [session, loadedForUser, saved]);

  if (authLoading) {
    return <main className="min-h-screen bg-[#f7f4ee] px-5 py-16 text-center text-sm text-foreground">Betöltés…</main>;
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-[#f7f4ee] px-5 py-16">
        <form onSubmit={signIn} className="mx-auto grid max-w-md gap-4 rounded-lg border border-border bg-card p-7 shadow-editorial">
          <div className="mb-2">
            <p className="mb-2 text-[10px] uppercase tracking-[2px] text-primary">Privát admin</p>
            <h1 className="font-display text-4xl text-foreground">SEO műszerfal</h1>
          </div>
          <div className="grid gap-2">
            <label htmlFor="admin-email" className="text-sm">E-mail</label>
            <input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className="min-h-11 rounded-sm border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="grid gap-2">
            <label htmlFor="admin-password" className="text-sm">Jelszó</label>
            <input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required className="min-h-11 rounded-sm border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
          </div>
          {authError && <p className="text-sm text-destructive" role="alert">{authError}</p>}
          <Button type="submit" variant="wedding"><LockKeyhole className="size-4" />Bejelentkezés</Button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-[#f7f4ee]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="text-[9px] uppercase tracking-[2px] text-primary">Pillangó Élmény</p>
            <h1 className="font-display text-2xl">AI Search Checklist</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-muted-foreground sm:inline">{session.user.email}</span>
            <Button variant="outline" size="icon" onClick={signOut} aria-label="Kijelentkezés"><LogOut className="size-4" /></Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8">
        <section className="mb-7 grid gap-5 rounded-lg border border-border bg-card p-5 md:grid-cols-[1fr_220px]">
          <div>
            <label htmlFor="audit-url" className="mb-2 block text-xs text-muted-foreground">Oldal ellenőrzése</label>
            <input id="audit-url" type="url" value={saved.url} onChange={(event) => setSaved((current) => ({ ...current, url: event.target.value }))} placeholder="https://www.pillangoelmeny.hu/" className="min-h-11 w-full rounded-sm border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="flex items-end gap-3">
            <div className="grid size-20 shrink-0 place-items-center rounded-full border-[6px] border-primary/30 text-sm font-semibold" style={{ background: `conic-gradient(var(--primary) ${progress * 3.6}deg, var(--muted) 0deg)` }}>
              <span className="grid size-14 place-items-center rounded-full bg-card">{progress}%</span>
            </div>
            <div>
              <p className="text-sm font-medium">AI-readiness</p>
              <p className="text-xs text-muted-foreground">{completed} / {allItems.length} kész</p>
              <p className="mt-1 text-[10px] text-muted-foreground" role="status">{saving ? "Mentés…" : "Minden változás mentve"}</p>
              {saveError && <p className="mt-1 text-[10px] text-destructive">{saveError}</p>}
            </div>
          </div>
        </section>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative min-w-0 flex-1 sm:max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Keresés a checklistben" className="min-h-11 w-full rounded-sm border border-border bg-card pl-10 pr-3 text-sm outline-none focus:border-primary" />
          </div>
          <Button variant="outline" onClick={resetChecklist}><RotateCcw className="size-4" />Reset</Button>
        </div>

        <div className="grid gap-4">
          {visibleCategories.map((category) => {
            const categoryCompleted = category.items.filter((item) => saved.checked.includes(item.id)).length;
            const isOpen = openCategories.includes(category.id);
            return (
              <section key={category.id} className="overflow-hidden rounded-lg border border-border bg-card">
                <button type="button" onClick={() => setOpenCategories((current) => current.includes(category.id) ? current.filter((id) => id !== category.id) : [...current, category.id])} className="flex w-full items-center gap-4 px-5 py-5 text-left">
                  <span className="font-display text-2xl text-primary">{category.number}</span>
                  <div className="min-w-0 flex-1"><h2 className="text-lg">{category.title}</h2><p className="mt-1 text-xs text-muted-foreground">{category.description}</p></div>
                  <span className="text-xs text-muted-foreground">{categoryCompleted}/{category.items.length}</span>
                  <ChevronDown className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="grid gap-2 border-t border-border px-5 py-4">
                    {category.items.map((item) => {
                      const checked = saved.checked.includes(item.id);
                      return (
                        <div key={item.id} className={`rounded-sm border p-3 transition-colors ${checked ? "border-primary/40 bg-primary/5" : "border-border bg-background"}`}>
                          <label className="flex cursor-pointer items-start gap-3">
                            <input type="checkbox" checked={checked} onChange={() => toggleItem(item.id)} className="mt-0.5 size-4 accent-primary" />
                            <span className="min-w-0 flex-1"><span className="block text-sm">{item.label}</span>{item.detail && <span className="mt-1 block text-xs text-muted-foreground">{item.detail}</span>}</span>
                            {checked && <Check className="mt-0.5 size-4 shrink-0 text-primary" />}
                          </label>
                          <textarea value={saved.notes[item.id] ?? ""} onChange={(event) => setSaved((current) => ({ ...current, notes: { ...current.notes, [item.id]: event.target.value } }))} placeholder="Jegyzet vagy következő lépés" rows={2} className="mt-3 w-full resize-y rounded-sm border border-border bg-card px-3 py-2 text-xs outline-none focus:border-primary" />
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
