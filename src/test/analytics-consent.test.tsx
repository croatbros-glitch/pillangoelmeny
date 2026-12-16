import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AnalyticsConsent, AnalyticsSettingsButton } from "@/components/analytics-consent";
import { trackConversion } from "@/lib/conversion";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
}));

describe("Analytics consent", () => {
  beforeEach(() => {
    localStorage.clear();
    document.getElementById("pillango-ga4")?.remove();
    delete (window as Window & { gtag?: unknown }).gtag;
    delete (window as Window & { dataLayer?: unknown }).dataLayer;
  });
  afterEach(cleanup);

  it("does not load analytics without consent and ignores rejected conversions", async () => {
    render(<AnalyticsConsent measurementId="G-TEST123" pathname="/" />);
    await screen.findByText("Elutasítom");
    expect(document.getElementById("pillango-ga4")).toBeNull();
    fireEvent.click(screen.getByText("Elutasítom"));
    trackConversion("quote_submitted", "private form value");
    expect(document.getElementById("pillango-ga4")).toBeNull();
    expect((window as Window & { dataLayer?: unknown }).dataLayer).toBeUndefined();
  });

  it("sends only a lead event after consent and stops after revocation", async () => {
    const { rerender } = render(<AnalyticsConsent measurementId="G-TEST123" pathname="/" />);
    fireEvent.click(await screen.findByText("Elfogadom"));
    await waitFor(() => expect(document.getElementById("pillango-ga4")).not.toBeNull());
    const dataLayer = (window as Window & { dataLayer: unknown[] }).dataLayer;
    trackConversion("quote_submitted", "private form value");
    const entries = dataLayer.map((entry) => Array.from(entry as ArrayLike<unknown>));
    expect(entries.filter((entry) => entry[0] === "event" && entry[1] === "generate_lead")).toHaveLength(1);
    expect(JSON.stringify(entries)).not.toContain("private form value");
    expect(screen.queryByText("Mérési beállítások")).not.toBeInTheDocument();
    expect(screen.queryByText("Analitikai hozzájárulás módosítása")).not.toBeInTheDocument();
    rerender(<><AnalyticsSettingsButton /><AnalyticsConsent measurementId="G-TEST123" pathname="/adatkezeles" /></>);
    fireEvent.click(screen.getByText("Analitikai hozzájárulás módosítása"));
    fireEvent.click(screen.getByText("Elutasítom"));
    const count = dataLayer.length;
    trackConversion("quote_submitted", "private form value");
    expect(dataLayer).toHaveLength(count);
  });

  it("does not activate without a valid ID or on the admin page", () => {
    localStorage.setItem("pillango:analytics-consent", "granted");
    const { rerender } = render(<AnalyticsConsent measurementId="" pathname="/" />);
    rerender(<AnalyticsConsent measurementId="G-TEST123" pathname="/admin" />);
    expect(document.getElementById("pillango-ga4")).toBeNull();
  });

  it("asks for consent on the live butterfly landing page before loading analytics", async () => {
    render(<AnalyticsConsent measurementId="G-TEST123" pathname="/elo-pillango-szolgaltatas" />);
    expect(await screen.findByText("Elutasítom")).toBeInTheDocument();
    expect(document.getElementById("pillango-ga4")).toBeNull();
    fireEvent.click(screen.getByText("Elfogadom"));
    await waitFor(() => expect(document.getElementById("pillango-ga4")).not.toBeNull());
  });

  it("stops measurement when consent is revoked in another tab", async () => {
    localStorage.setItem("pillango:analytics-consent", "granted");
    render(<AnalyticsConsent measurementId="G-TEST123" pathname="/" />);
    await waitFor(() => expect(document.getElementById("pillango-ga4")).not.toBeNull());
    const dataLayer = (window as Window & { dataLayer: unknown[] }).dataLayer;
    localStorage.setItem("pillango:analytics-consent", "denied");
    fireEvent(window, new StorageEvent("storage", { key: "pillango:analytics-consent", newValue: "denied" }));
    expect((window as unknown as Record<string, unknown>)["ga-disable-G-TEST123"]).toBe(true);
    await waitFor(() => expect(screen.queryByText("Elutasítom")).not.toBeInTheDocument());
    const count = dataLayer.length;
    trackConversion("quote_submitted", "test");
    expect(dataLayer).toHaveLength(count);
  });

  it("records public page changes without query strings and stops tracking admin routes", async () => {
    localStorage.setItem("pillango:analytics-consent", "granted");
    const { rerender } = render(<AnalyticsConsent measurementId="G-TEST123" pathname="/" />);
    await waitFor(() => expect(document.getElementById("pillango-ga4")).not.toBeNull());
    const dataLayer = (window as Window & { dataLayer: unknown[] }).dataLayer;
    rerender(<AnalyticsConsent measurementId="G-TEST123" pathname="/about" />);
    await waitFor(() => {
      const entries = dataLayer.map((entry) => Array.from(entry as ArrayLike<unknown>));
      expect(entries.some((entry) => entry[1] === "page_view" && (entry[2] as { page_location: string }).page_location.endsWith("/about"))).toBe(true);
    });
    rerender(<AnalyticsConsent measurementId="G-TEST123" pathname="/admin" />);
    const count = dataLayer.length;
    trackConversion("quote_submitted", "test");
    expect(dataLayer).toHaveLength(count);
  });
});