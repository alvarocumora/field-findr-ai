// Display only. Never manufacture a completion timestamp for a legacy record.
export function visitReview(status: string, completedAt: string | null) {
  const legacy = status === 'completada';
  const closed = legacy || status === 'done';
  return {
    closed,
    legacy,
    needsConfirmation: closed && !completedAt,
  };
}
