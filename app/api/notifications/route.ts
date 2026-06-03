import { NotificationChannel } from "@prisma/client";
import { prisma } from "@/lib/db";
import { handleError, ok } from "@/lib/api";
import { queueNotification } from "@/lib/integrations/notifications";

export async function GET() {
  try {
    const notifications = await prisma.notification.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    return ok(notifications);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const input = await request.json();
    const notification = await queueNotification({
      channel: input.channel as NotificationChannel,
      recipient: String(input.recipient),
      subject: input.subject ? String(input.subject) : undefined,
      body: String(input.body),
      metadata: input.metadata
    });
    return ok(notification, 201);
  } catch (error) {
    return handleError(error);
  }
}
