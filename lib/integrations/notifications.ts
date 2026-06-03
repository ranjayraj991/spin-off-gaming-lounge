import { NotificationChannel, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";

type NotificationInput = {
  channel: NotificationChannel;
  recipient: string;
  subject?: string;
  body: string;
  metadata?: Record<string, unknown>;
};

export async function queueNotification(input: NotificationInput) {
  return prisma.notification.create({
    data: {
      channel: input.channel,
      recipient: input.recipient,
      subject: input.subject,
      body: input.body,
      metadata: input.metadata as Prisma.InputJsonValue | undefined
    }
  });
}

export async function notifyBookingConfirmed(phone: string, message: string, email?: string) {
  const jobs = [
    queueNotification({
      channel: NotificationChannel.WHATSAPP,
      recipient: phone,
      body: message
    }),
    queueNotification({
      channel: NotificationChannel.SMS,
      recipient: phone,
      body: message
    })
  ];

  if (email) {
    jobs.push(
      queueNotification({
        channel: NotificationChannel.EMAIL,
        recipient: email,
        subject: "SPIN-OFF booking confirmed",
        body: message
      })
    );
  }

  return Promise.all(jobs);
}
