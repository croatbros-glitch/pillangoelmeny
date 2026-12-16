// Set this to the confirmed partner's full https:// URL when it becomes available.
export const liveButterflyPartnerUrl: string = "";

export function getLiveButterflyPartnerUrl(value: string = liveButterflyPartnerUrl): string | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}