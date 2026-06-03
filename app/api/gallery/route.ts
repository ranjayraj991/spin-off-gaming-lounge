import { prisma } from "@/lib/db";
import { handleError, ok } from "@/lib/api";

export async function GET() {
  try {
    const photos = await prisma.galleryPhoto.findMany({
      include: { album: true },
      orderBy: { createdAt: "desc" },
      take: 80
    });
    return ok(photos);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const photo = await prisma.galleryPhoto.create({
      data: {
        publicId: String(body.publicId),
        secureUrl: String(body.secureUrl),
        alt: body.alt ? String(body.alt) : undefined,
        albumId: body.albumId ? String(body.albumId) : undefined
      }
    });
    return ok(photo, 201);
  } catch (error) {
    return handleError(error);
  }
}
