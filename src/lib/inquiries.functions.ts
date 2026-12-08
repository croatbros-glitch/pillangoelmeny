import { createServerFn } from "@tanstack/react-start";
import { inquirySchema } from "./inquiry-schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }) => {
    // Public submission only. Validation, CSRF middleware and atomic database rate
    // limiting protect this privileged write; no private data is returned.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: id, error } = await supabaseAdmin.rpc("submit_wedding_inquiry", {
      p_name: data.name,
      p_email: data.email,
      p_phone: data.phone,
      ...(data.weddingDate ? { p_wedding_date: data.weddingDate } : {}),
      p_venue: data.venue,
      p_experience: data.experience,
      ...(data.guestCount ? { p_guest_count: Number(data.guestCount) } : {}),
      p_message: data.message,
    });
    if (error || !id) return { success: false, message: "Az ajánlatkérést most nem sikerült elmenteni. Próbáld újra később; többszöri küldés esetén várj 15 percet." };
    return { success: true, message: "Ajánlatkérésed megérkezett." };
  });