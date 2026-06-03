export type BillingInput = {
  startedAt: Date;
  endedAt: Date;
  pausedSeconds?: number;
  hourlyRate: number;
  taxRate?: number;
};

export function calculateBill(input: BillingInput) {
  const elapsedSeconds = Math.max(0, Math.floor((input.endedAt.getTime() - input.startedAt.getTime()) / 1000));
  const billableSeconds = Math.max(0, elapsedSeconds - (input.pausedSeconds ?? 0));
  const durationMins = Math.max(1, Math.ceil(billableSeconds / 60));
  const hours = durationMins / 60;
  const subtotal = roundMoney(hours * input.hourlyRate);
  const tax = roundMoney(subtotal * (input.taxRate ?? 0));
  const total = roundMoney(subtotal + tax);

  return {
    durationMins,
    subtotal,
    tax,
    total
  };
}

export function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}
