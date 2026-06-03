import { prisma } from "@/lib/db";
import { contactSchema } from "@/lib/validation";
import { handleError, ok } from "@/lib/api";

export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    return ok(messages);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = contactSchema.parse(await request.json());
    const customer = await prisma.customer.upsert({
      where: { phone: input.phone },
      update: { name: input.name, email: input.email || undefined },
      create: { name: input.name, phone: input.phone, email: input.email || undefined }
    });
    const message = await prisma.contactMessage.create({
      data: { ...input, email: input.email || undefined, customerId: customer.id }
    });
    return ok(message, 201);
  } catch (error) {
    return handleError(error);
  }
}
