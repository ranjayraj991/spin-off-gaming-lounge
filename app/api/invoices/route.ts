import { prisma } from "@/lib/db";
import { handleError, ok } from "@/lib/api";

export async function GET() {
  try {
    const invoices = await prisma.invoice.findMany({
      include: { customer: true, session: true },
      orderBy: { createdAt: "desc" },
      take: 100
    });
    return ok(invoices);
  } catch (error) {
    return handleError(error);
  }
}
