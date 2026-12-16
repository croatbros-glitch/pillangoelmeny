import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LiveButterflyPage } from "@/routes/elo-pillango-szolgaltatas";
import { getLiveButterflyPartnerUrl } from "@/lib/live-butterfly";

vi.mock("@/lib/live-butterfly", () => ({ getLiveButterflyPartnerUrl: vi.fn() }));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => options,
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string; className?: string }) => <a href={to} {...props}>{children}</a>,
}));

afterEach(() => { cleanup(); vi.resetAllMocks(); });

describe("live butterfly landing", () => {
  it("shows a coming-soon message without an external partner link", () => {
    vi.mocked(getLiveButterflyPartnerUrl).mockReturnValue(null);
    render(<LiveButterflyPage />);
    expect(screen.getByRole("status")).toHaveTextContent("hamarosan elérhetők");
    expect(screen.queryByRole("link", { name: /szolgáltató weboldalára/i })).not.toBeInTheDocument();
  });

  it("links to the configured partner safely when a URL exists", () => {
    vi.mocked(getLiveButterflyPartnerUrl).mockReturnValue("https://example.com/partner");
    render(<LiveButterflyPage />);
    const link = screen.getByRole("link", { name: /szolgáltató weboldalára/i });
    expect(link).toHaveAttribute("href", "https://example.com/partner");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});