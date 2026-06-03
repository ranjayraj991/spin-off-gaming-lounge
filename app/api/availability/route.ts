import { getAvailability } from "@/lib/availability";
import { handleError, ok } from "@/lib/api";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const startsAt = url.searchParams.get("startsAt");
    const endsAt = url.searchParams.get("endsAt");
    const data = await getAvailability(startsAt ? new Date(startsAt) : undefined, endsAt ? new Date(endsAt) : undefined);
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}
