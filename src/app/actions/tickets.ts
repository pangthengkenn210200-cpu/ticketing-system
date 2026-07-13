"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { nextStatusFor, type TicketAction } from "@/lib/workflow";
import { NewTicketFormSchema, NewTicketFormState } from "@/lib/definitions-ticket";

export async function createTicket(
  _state: NewTicketFormState,
  formData: FormData
): Promise<NewTicketFormState> {
  const user = await requireUser();

  const validatedFields = NewTicketFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    categoryId: formData.get("categoryId"),
    priority: formData.get("priority"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { title, description, categoryId, priority } = validatedFields.data;

  const category = await prisma.category.findUnique({ where: { id: categoryId } });
  if (!category) {
    return { message: "Selected category no longer exists." };
  }

  const ticket = await prisma.ticket.create({
    data: {
      title,
      description,
      priority,
      categoryId,
      requesterId: user.id,
      picId: category.picId,
      events: {
        create: {
          userId: user.id,
          action: "SUBMITTED",
        },
      },
    },
  });

  redirect(`/tickets/${ticket.id}`);
}

export async function performTicketAction(
  ticketId: string,
  action: TicketAction,
  comment: string
) {
  const user = await requireUser();

  const ticket = await prisma.ticket.findUnique({ where: { id: ticketId } });
  if (!ticket) throw new Error("Ticket not found");

  const canAct = user.role === "ADMIN" || (user.role === "PIC" && ticket.picId === user.id);
  if (!canAct) throw new Error("You are not authorized to act on this ticket");

  const nextStatus = nextStatusFor(action, ticket.status);
  if (!nextStatus) throw new Error("This action is not available for the ticket's current status");

  await prisma.$transaction([
    prisma.ticket.update({
      where: { id: ticketId },
      data: { status: nextStatus },
    }),
    prisma.ticketEvent.create({
      data: {
        ticketId,
        userId: user.id,
        action,
        comment: comment.trim() || null,
      },
    }),
  ]);

  revalidatePath(`/tickets/${ticketId}`);
  revalidatePath("/");
}

export async function reassignTicketPic(ticketId: string, picId: string) {
  const user = await requireUser();
  if (user.role !== "ADMIN") throw new Error("Only admins can reassign tickets");

  const pic = await prisma.user.findUnique({ where: { id: picId } });
  if (!pic || pic.role !== "PIC") throw new Error("Selected user is not a PIC");

  await prisma.$transaction([
    prisma.ticket.update({ where: { id: ticketId }, data: { picId } }),
    prisma.ticketEvent.create({
      data: {
        ticketId,
        userId: user.id,
        action: "REASSIGNED",
        comment: `Reassigned to ${pic.name}`,
      },
    }),
  ]);

  revalidatePath(`/tickets/${ticketId}`);
}
