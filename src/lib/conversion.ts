// Integration point for consent-aware analytics. Never send personal information.
export function trackConversion(event: "cta_click" | "quote_submitted", source: string) {
  window.dispatchEvent(new CustomEvent("pillango:conversion", { detail: { event, source } }));
}