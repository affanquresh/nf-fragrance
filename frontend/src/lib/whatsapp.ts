import { formatInr } from "@/lib/utils";

export const WHATSAPP_NUMBER = "919004937856";
export const WHATSAPP_BASE_URL = "https://wa.me/919004937856";

export type PaymentPreference = "cod" | "online";

export const PAYMENT_PREFERENCE_LABELS: Record<PaymentPreference, string> = {
  cod: "Cash on Delivery (COD)",
  online: "Online Payment — Payment Link to Be Shared",
};

export interface CheckoutCustomer {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface CheckoutMessageItem {
  name: string;
  sizeMl: number;
  quantity: number;
  priceInr: number;
}

export function generateOrderReference(now: Date = new Date()): string {
  const ymd =
    now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  let rand = "";
  for (let i = 0; i < 4; i++) {
    rand += Math.floor(Math.random() * 10).toString();
  }
  return `NF-${ymd}-${rand}`;
}

export function buildOrderMessage(
  orderReference: string,
  customer: CheckoutCustomer,
  items: CheckoutMessageItem[],
  totalInr: number,
  preference: PaymentPreference
): string {
  const lines: string[] = [];

  lines.push("NEW ORDER REQUEST — NF FRAGRANCE");
  lines.push("");
  lines.push(`Order Reference: ${orderReference}`);
  lines.push("");
  lines.push("Hello! I would like to place an order.");
  lines.push("");
  lines.push("CUSTOMER DETAILS");
  lines.push(`Name: ${customer.fullName}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Email: ${customer.email}`);
  lines.push("");
  lines.push("DELIVERY ADDRESS");
  lines.push(`Address: ${customer.addressLine1}`);
  const landmark = customer.landmark?.trim();
  if (landmark) {
    lines.push(`Landmark: ${landmark}`);
  }
  lines.push(`City: ${customer.city}`);
  lines.push(`State: ${customer.state}`);
  lines.push(`PIN Code: ${customer.pincode}`);
  lines.push("");
  lines.push("ORDER SUMMARY");
  for (const item of items) {
    const lineTotal = formatInr(item.priceInr * item.quantity);
    lines.push(`${item.name} — ${item.sizeMl}ml × ${item.quantity} — ${lineTotal}`);
  }
  lines.push("");
  lines.push(`TOTAL: ${formatInr(totalInr)}`);
  lines.push("");
  lines.push(`PAYMENT PREFERENCE: ${PAYMENT_PREFERENCE_LABELS[preference]}`);
  lines.push("");
  lines.push("Please confirm my order. Thank you!");

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
