"use client";

import React from "react";
import Link from "next/link";
import { OrderLine, paymentStatusLabel, paymentMethodLabel } from "@/lib/payment/dummyGateway";
import { formatInr } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

export interface OrderConfirmationData {
  orderId: string;
  transactionId: string;
  amountInr: number;
  method: "prepaid" | "cod";
  customerName: string;
  email: string;
  placedAt: string;
  lines: OrderLine[];
}

interface OrderConfirmationProps {
  order: OrderConfirmationData;
}

export default function OrderConfirmation({ order }: OrderConfirmationProps) {
  const statusLabel = paymentStatusLabel(order.method);

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="bg-surface-container-low border border-surface-variant overflow-hidden">
        {/* Header */}
        <div className="bg-primary text-on-primary p-8 md:p-10 text-center">
          <CheckCircle2 className="w-14 h-14 text-gold mx-auto stroke-[1.5]" />
          <h2 className="text-display-md-mobile md:text-display-md font-serif font-normal uppercase tracking-wider mt-5">
            Thank You
          </h2>
          <p className="text-body-md text-on-primary/70 mt-2">
            {order.customerName
              ? `Your order is confirmed, ${order.customerName}.`
              : "Your order is confirmed."}
          </p>
        </div>

        {/* Details */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-surface-container-lowest border border-surface-variant">
              <p className="text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                Order ID
              </p>
              <p className="text-body-md text-primary font-medium mt-1">
                {order.orderId}
              </p>
            </div>
            <div className="p-4 bg-surface-container-lowest border border-surface-variant">
              <p className="text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                Payment Status
              </p>
              <p className="text-body-md text-secondary font-medium mt-1">
                {statusLabel}
              </p>
            </div>
            <div className="p-4 bg-surface-container-lowest border border-surface-variant">
              <p className="text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                Transaction ID
              </p>
              <p className="text-body-md text-primary font-medium mt-1 break-all">
                {order.transactionId}
              </p>
            </div>
            <div className="p-4 bg-surface-container-lowest border border-surface-variant">
              <p className="text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                Order Amount
              </p>
              <p className="text-headline-sm font-serif text-primary mt-1">
                {formatInr(order.amountInr)}
              </p>
            </div>
          </div>

          <div className="border-t border-surface-variant pt-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-label-md uppercase tracking-[0.2em] text-primary font-medium">
                Order Summary
              </h3>
              <span className="text-label-sm uppercase tracking-wider text-on-surface-variant">
                {paymentMethodLabel(order.method)}
              </span>
            </div>
            <div className="divide-y divide-surface-variant border-y border-surface-variant">
              {order.lines.map((line) => (
                <div key={line.key} className="py-3 flex justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-body-sm text-primary truncate">{line.title}</p>
                    <p className="text-label-sm text-on-surface-variant">
                      {line.detail}
                    </p>
                  </div>
                  <span className="text-body-sm text-primary flex-shrink-0">
                    {formatInr(line.amountInr)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-baseline py-3">
              <span className="text-label-md uppercase tracking-wider text-on-surface-variant">
                Total Paid
              </span>
              <span className="text-headline-sm font-serif text-primary">
                {formatInr(order.amountInr)}
              </span>
            </div>
          </div>

          <div className="text-body-sm text-on-surface-variant leading-relaxed">
            A confirmation has been recorded for{" "}
            <span className="text-primary">{order.email}</span>. Placed{" "}
            {new Date(order.placedAt).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
            .
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/"
              className="flex-1 py-3.5 px-8 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] text-center hover:bg-secondary transition-colors"
            >
              Return to Atelier
            </Link>
            <Link
              href="/shop"
              className="flex-1 py-3.5 px-8 border border-primary text-primary text-label-md uppercase tracking-[0.2em] text-center hover:bg-surface-container transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
