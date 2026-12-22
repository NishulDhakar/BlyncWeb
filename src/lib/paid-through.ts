/**
 * When a cancelled subscription's paid access should end.
 *
 * Uses the end of the current Razorpay billing cycle, but never later than the
 * expiry already stored from the last successful charge. That way a cycle that
 * was never paid for does not extend access.
 */
export function getPaidThrough(
  storedExpiry: Date | null | undefined,
  currentCycleEndSeconds: unknown,
  now: Date = new Date()
): Date {
  // No stored expiry means no charge ever succeeded.
  if (!storedExpiry) return now;

  const cycleEnd =
    typeof currentCycleEndSeconds === "number"
      ? new Date(currentCycleEndSeconds * 1000)
      : storedExpiry;

  const paidThrough = cycleEnd < storedExpiry ? cycleEnd : storedExpiry;
  return paidThrough > now ? paidThrough : now;
}
