"use server";

import { auth } from "@/auth";
import {
  parseApprovalSelection,
  selectionInputName,
} from "@/components/moderation/selection";
import { getQueueNeighbours } from "@/models/ModerationQueue";
import { EditAction, EditStatus } from "@/prisma/enums";
import {
  approveRequest,
  rejectRequest,
  Resolution,
  zResolution,
} from "@/models/ModerationRequest";
import {
  canModerate,
  getDeleteLarpInitialStatusForUser,
  getUserFromSession,
} from "@/models/User";
import { iso } from "@/prisma/dates";
import { db } from "@/prisma/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";

const MarkCheckedRequest = z.object({
  reason: z.string().max(2000).optional(),
});
const ResolveRequest = MarkCheckedRequest.extend({
  resolution: zResolution,
});

export async function resolveRequest(
  locale: string,
  requestId: string,
  formData: FormData,
) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Login required");
  }

  const [request, actor] = await Promise.all([
    db.orm.public.ModerationRequest.first({ id: requestId }),
    getUserFromSession(session),
  ]);

  if (!request) {
    throw new Error("Request not found");
  }

  if (!actor) {
    throw new Error("User not found");
  }

  if (!canModerate(actor)) {
    throw new Error("Insufficient privileges");
  }

  if (
    request.action === EditAction.DELETE &&
    getDeleteLarpInitialStatusForUser(actor) !== EditStatus.APPROVED
  ) {
    throw new Error("Only admins can approve deletion requests");
  }

  // Already resolved, typically by submitting again from a page left open or reached with
  // Back; the request page shows how it was resolved.
  if (request.status !== EditStatus.VERIFIED) {
    return void redirect(`/moderate/${request.id}`);
  }

  const resolveRequest = ResolveRequest.parse(
    Object.fromEntries(formData.entries()),
  );
  const selection =
    request.action === EditAction.DELETE
      ? undefined
      : parseApprovalSelection(
          formData
            .getAll(selectionInputName)
            .filter((v) => typeof v === "string"),
        );
  const neighbours = await getQueueNeighbours(actor, request);

  console.log("AUDIT", "resolveRequest", {
    actorUserId: actor.id,
    requestId: request.id,
    resolution: resolveRequest.resolution,
    action: request.action,
    larpId: request.larpId,
  });

  switch (resolveRequest.resolution) {
    case Resolution.APPROVED:
      const larp = await approveRequest(
        request,
        actor,
        resolveRequest.reason || null,
        EditStatus.APPROVED,
        selection,
      );
      revalidatePath(`/${locale}/larp/${larp.id}`);
      break;

    case Resolution.REJECTED:
      await rejectRequest(request, actor, resolveRequest.reason || null);
      break;
  }

  redirectToNext(locale, request.id, neighbours?.afterHandledId ?? null);
}

/**
 * Moves on to the next open request of the same kind, or back to the queue when none is left,
 * saying which request was just handled.
 */
function redirectToNext(
  locale: string,
  handledId: string,
  nextId: string | null,
): never {
  revalidatePath(`/${locale}/moderate`, "layout");
  redirect(
    nextId
      ? `/moderate/${nextId}?handled=${handledId}`
      : `/moderate?handled=${handledId}`,
  );
}

export async function markChecked(
  locale: string,
  requestId: string,
  formData: FormData,
) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Login required");
  }

  const [request, actor] = await Promise.all([
    db.orm.public.ModerationRequest.first({ id: requestId }),
    getUserFromSession(session),
  ]);

  if (!request) {
    throw new Error("Request not found");
  }

  if (!actor) {
    throw new Error("User not found");
  }

  if (!canModerate(actor)) {
    throw new Error("Insufficient privileges");
  }

  // Already checked, typically by submitting again from a page left open or reached with
  // Back; the request page shows how it was resolved.
  if (request.status !== EditStatus.AUTO_APPROVED) {
    return void redirect(`/moderate/${request.id}`);
  }

  const markChecked = MarkCheckedRequest.parse(
    Object.fromEntries(formData.entries()),
  );
  const neighbours = await getQueueNeighbours(actor, request);

  console.log("AUDIT", "markChecked", {
    actorUserId: actor.id,
    requestId: request.id,
    resolution: Resolution.APPROVED,
    action: request.action,
    larpId: request.larpId,
  });

  await db.orm.public.ModerationRequest.where({ id: request.id }).updateFirst({
    status: EditStatus.APPROVED,
    resolvedAt: iso(new Date()),
    resolvedById: actor.id,
    resolvedMessage: markChecked.reason || null,
  });

  redirectToNext(locale, request.id, neighbours?.afterHandledId ?? null);
}
