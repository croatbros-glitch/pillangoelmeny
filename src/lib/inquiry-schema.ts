import { z } from "zod";

export const experienceOptions = ["Butterfly Moment", "Butterfly Show", "Premium Wedding Experience", "Photobox kombináció", "Még nem tudom"] as const;
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Kérjük, add meg a neved.").max(100),
  email: z.string().trim().email("Kérjük, adj meg érvényes e-mail címet.").max(254).transform((value) => value.toLowerCase()),
  phone: z.string().trim().min(7, "Kérjük, adj meg érvényes telefonszámot.").max(30).regex(/^[+\d\s()\-]+$/, "Kérjük, ellenőrizd a telefonszámot."),
  weddingDate: z.string().refine((value) => value === "" || (/^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))), "Kérjük, ellenőrizd a dátumot."),
  venue: z.string().trim().min(2, "Kérjük, add meg a helyszínt vagy a települést.").max(200),
  experience: z.enum(experienceOptions),
  guestCount: z.string().refine((value) => value === "" || (/^\d+$/.test(value) && Number(value) > 0 && Number(value) <= 100000), "Kérjük, adj meg érvényes vendégszámot."),
  message: z.string().trim().max(3000, "Az üzenet legfeljebb 3000 karakter lehet."),
  consent: z.boolean().refine((value) => value === true, "Az ajánlatkéréshez fogadd el az adatkezelési tájékoztatót."),
  website: z.string().max(0, "Az ajánlatkérés nem küldhető el."),
});
export type InquiryInput = z.input<typeof inquirySchema>;