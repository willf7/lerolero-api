import { z } from "zod";
import { TextSizeEnum } from "../enum/text-size.enum";

export const GenerateLeroLeroDto = z.object({
  message: z.string().min(1, "Message is required"),
  textSize: z.enum(TextSizeEnum).default(TextSizeEnum.MEDIUM),
  
});
export type GenerateLeroLeroInput = z.infer<typeof GenerateLeroLeroDto>;
