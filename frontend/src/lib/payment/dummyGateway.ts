export type PaymentMethod = "prepaid" | "cod";
export type PaymentOutcome = "success" | "failed";

export interface PaymentSession {
  orderId: string;
  amountInr: number;
  method: PaymentMethod;
  createdAt: string;
}

export interface OrderLine {
  key: string;
  title: string;
  detail: string;
  amountInr: number;
}

export interface PaymentSuccess {
  status: "success";
  orderId: string;
  transactionId: string;
  amountInr: number;
  method: PaymentMethod;
  paidAt: string;
}

export interface PaymentFailure {
  status: "failed";
  orderId: string;
  amountInr: number;
  method: PaymentMethod;
  reason: string;
}

export type PaymentResult = PaymentSuccess | PaymentFailure;

const TRANSACTION_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomDigits(length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += Math.floor(Math.random() * 10).toString();
  }
  return out;
}

function randomTransactionPart(length: number): string {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += TRANSACTION_CHARS[Math.floor(Math.random() * TRANSACTION_CHARS.length)];
  }
  return out;
}

export function createPaymentSession(
  amountInr: number,
  method: PaymentMethod
): PaymentSession {
  const now = new Date();
  const ymd =
    now.getFullYear().toString().slice(2) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  return {
    orderId: `NFR-${ymd}-${randomDigits(4)}`,
    amountInr,
    method,
    createdAt: now.toISOString(),
  };
}

export function generateTransactionId(): string {
  return `TXN-NFR-${randomTransactionPart(10)}`;
}

export async function processDummyPayment(
  session: PaymentSession,
  outcome: PaymentOutcome
): Promise<PaymentResult> {
  const delayMs = outcome === "success" ? 1400 : 900;
  await new Promise<void>((resolve) => {
    setTimeout(resolve, delayMs);
  });

  if (outcome === "success") {
    return {
      status: "success",
      orderId: session.orderId,
      transactionId: generateTransactionId(),
      amountInr: session.amountInr,
      method: session.method,
      paidAt: new Date().toISOString(),
    };
  }

  return {
    status: "failed",
    orderId: session.orderId,
    amountInr: session.amountInr,
    method: session.method,
    reason: "The simulated payment was declined.",
  };
}

export function paymentStatusLabel(method: PaymentMethod): string {
  return method === "cod" ? "Confirmed · Pay on Delivery" : "Paid · Simulated";
}

export function paymentMethodLabel(method: PaymentMethod): string {
  return method === "cod" ? "Cash on Delivery" : "Prepaid · UPI, Cards & Netbanking";
}
