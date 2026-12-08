import { Link } from "@tanstack/react-router";

export function ButterflyMark({ className = "butterfly-mark" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 50 46" fill="none" aria-hidden="true"><path d="M25 23C20 6 5 2 4 12c-1 10 12 14 21 11ZM25 23C30 6 45 2 46 12c1 10-12 14-21 11ZM25 24C15 20 8 28 12 34c4 5 12-1 13-10ZM25 24C35 20 42 28 38 34c-4 5-12-1-13-10Z" stroke="currentColor" strokeWidth="1"/><path d="M25 17v17M25 18l-4-8m4 8 4-8M25 23 9 12m16 11 16-11M25 24l-11 8m11-8 11 8" stroke="currentColor" strokeWidth=".7"/></svg>;
}
export function Brand() {
  return <Link to="/" className="brand" aria-label="Pillangó Élmény – főoldal"><ButterflyMark /><span><span className="brand-name">Pillangó Élmény</span><span className="brand-tag">Egy pillanat. Örök emlék.</span></span></Link>;
}