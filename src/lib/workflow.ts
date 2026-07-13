import type { TicketStatus } from "@/generated/prisma/enums";

export type TicketAction = "START_REVIEW" | "APPROVE" | "REJECT" | "COMPLETE";

const TRANSITIONS: Record<TicketAction, { from: TicketStatus[]; to: TicketStatus }> = {
  START_REVIEW: { from: ["NEW"], to: "IN_REVIEW" },
  APPROVE: { from: ["NEW", "IN_REVIEW"], to: "APPROVED" },
  REJECT: { from: ["NEW", "IN_REVIEW"], to: "REJECTED" },
  COMPLETE: { from: ["APPROVED"], to: "COMPLETED" },
};

export function nextStatusFor(action: TicketAction, current: TicketStatus): TicketStatus | null {
  const transition = TRANSITIONS[action];
  if (!transition.from.includes(current)) return null;
  return transition.to;
}

export function availableActions(status: TicketStatus): TicketAction[] {
  return (Object.keys(TRANSITIONS) as TicketAction[]).filter((action) =>
    TRANSITIONS[action].from.includes(status)
  );
}

export const STATUS_LABELS: Record<TicketStatus, string> = {
  NEW: "New",
  IN_REVIEW: "In Review",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  COMPLETED: "Completed",
};

export const ACTION_LABELS: Record<TicketAction, string> = {
  START_REVIEW: "Start Review",
  APPROVE: "Approve",
  REJECT: "Reject",
  COMPLETE: "Mark Completed",
};
