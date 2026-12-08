import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const CONTACT_EMAIL = "geral@hortaboa.com";
const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().min(3).max(120).refine((value) => !/[\r\n]/.test(value)),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(250).optional(),
  formStartedAt: z.number().int().positive(),
});

let sendWindow = { startedAt: 0, count: 0 };

function allowSubmission(now: number) {
  if (now - sendWindow.startedAt >= 60_000 || now < sendWindow.startedAt) {
    sendWindow = { startedAt: now, count: 0 };
  }
  if (sendWindow.count >= 12) return false;
  sendWindow.count += 1;
  return true;
}

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { ok: true };

    const elapsed = Date.now() - data.formStartedAt;
    if (elapsed < 1500 || elapsed > 60 * 60 * 1000) {
      throw new Error("Não foi possível validar o formulário. Atualize a página e tente novamente.");
    }
    if (!allowSubmission(Date.now())) {
      throw new Error("Muitas mensagens foram enviadas. Aguarde um pouco e tente novamente.");
    }

    const details = [
      "Nova mensagem recebida através dos Contactos da Horta Boa",
      "",
      `Nome: ${data.name}`,
      `Email: ${data.email}`,
      `Telefone: ${data.phone?.trim() || "Não indicado"}`,
      `Assunto: ${data.subject}`,
      "",
      "Mensagem:",
      data.message,
    ].join("\n");
    const { sendEmail } = await import("@/lib/notify.server");
    await sendEmail(CONTACT_EMAIL, `Contactos Horta Boa: ${data.subject}`, details, data.email);
    return { ok: true };
  });