"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  PaymentSession,
  OrderLine,
  PaymentOutcome,
  PaymentSuccess,
  processDummyPayment,
  paymentMethodLabel,
} from "@/lib/payment/dummyGateway";
import { formatInr } from "@/lib/utils";
import { X, Loader2, CheckCircle2, XCircle, RefreshCw, CreditCard } from "lucide-react";

type GatewayPhase = "select" | "processing" | "failed";

interface DummyPaymentGatewayProps {
  session: PaymentSession;
  lines: OrderLine[];
  customerName: string;
  onPaid: (result: PaymentSuccess) => void;
  onClose: () => void;
}

export default function DummyPaymentGateway({
  session,
  lines,
  customerName,
  onPaid,
  onClose,
}: DummyPaymentGatewayProps) {
  const [phase, setPhase] = useState<GatewayPhase>("select");
  const [failureReason, setFailureReason] = useState<string>("");
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (phase === "processing") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, onClose]);

  const handleOutcome = async (outcome: PaymentOutcome) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setPhase("processing");
    const result = await processDummyPayment(session, outcome);
    if (result.status === "success") {
      onPaid(result);
      return;
    }
    inFlightRef.current = false;
    setFailureReason(result.reason);
    setPhase("failed");
  };

  const canDismiss = phase !== "processing";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-primary/60 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Demo payment gateway"
    >
      <div
        className="w-full sm:max-w-md bg-surface border border-surface-variant shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gateway Header */}
        <div className="bg-primary text-on-primary p-5 relative">
          {canDismiss && (
            <button
              onClick={onClose}
              aria-label="Close payment gateway"
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-on-primary/70 hover:text-on-primary transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          )}

          <div className="inline-flex items-center gap-2 border border-gold px-2.5 py-1 mb-4">
            <span className="w-1.5 h-1.5 bg-gold rounded-full" />
            <span className="text-label-sm uppercase tracking-[0.25em] text-gold">
              Test Mode · Demo Payment
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-gold/60 flex items-center justify-center flex-shrink-0">
              <span className="font-serif text-gold text-lg leading-none">N</span>
            </div>
            <div>
              <p className="font-serif text-headline-sm tracking-[0.15em] uppercase">
                NF Fragrance
              </p>
              <p className="text-label-sm text-on-primary/60 tracking-wider uppercase">
                Simulated Checkout
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-on-primary/15 flex items-baseline justify-between">
            <span className="text-label-sm uppercase tracking-[0.2em] text-on-primary/60">
              Amount Payable
            </span>
            <span className="text-headline-lg font-serif font-normal">
              {formatInr(session.amountInr)}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {phase === "select" && (
            <div className="space-y-5">
              <div>
                <h3 className="text-label-md uppercase tracking-[0.2em] text-primary font-medium">
                  Payment Summary
                </h3>
                <div className="mt-3 divide-y divide-surface-variant border-y border-surface-variant">
                  {lines.map((line) => (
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
                    Total
                  </span>
                  <span className="text-headline-sm font-serif text-primary">
                    {formatInr(session.amountInr)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-label-sm text-on-surface-variant tracking-wider uppercase">
                <CreditCard className="w-4 h-4 text-secondary stroke-[1.5]" />
                <span>{paymentMethodLabel(session.method)}</span>
              </div>

              {customerName && (
                <p className="text-body-sm text-on-surface-variant">
                  Paying as <span className="text-primary">{customerName}</span>
                </p>
              )}

              <div className="space-y-3 pt-1">
                <button
                  onClick={() => handleOutcome("success")}
                  className="w-full py-3.5 px-6 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] font-medium hover:bg-secondary transition-colors"
                >
                  Payment Successful
                </button>
                <button
                  onClick={() => handleOutcome("failed")}
                  className="w-full py-3.5 px-6 border border-outline-variant bg-surface-container-lowest text-primary text-label-md uppercase tracking-[0.2em] font-medium hover:border-primary transition-colors"
                >
                  Payment Failed
                </button>
              </div>

              <p className="text-label-sm text-on-surface-variant leading-relaxed text-center">
                This is a simulated payment interface for demonstration. No real
                payment is collected and no card or banking details are requested.
              </p>
            </div>
          )}

          {phase === "processing" && (
            <div className="py-10 flex flex-col items-center text-center space-y-4">
              <Loader2 className="w-10 h-10 text-secondary animate-spin stroke-[1.5]" />
              <div>
                <p className="text-headline-sm text-primary font-serif">
                  Processing simulated payment
                </p>
                <p className="text-body-sm text-on-surface-variant mt-1">
                  Please do not close this window.
                </p>
              </div>
              <p className="text-label-sm uppercase tracking-[0.2em] text-on-surface-variant">
                {formatInr(session.amountInr)} · {session.orderId}
              </p>
            </div>
          )}

          {phase === "failed" && (
            <div className="py-4 flex flex-col items-center text-center space-y-4">
              <XCircle className="w-12 h-12 text-error stroke-[1.5]" />
              <div>
                <h3 className="text-headline-lg text-primary font-serif font-normal uppercase tracking-wider">
                  Payment Failed
                </h3>
                <p className="text-body-md text-on-surface-variant mt-2 max-w-xs mx-auto leading-relaxed">
                  {failureReason} No amount has been charged. Your details and bag
                  are untouched.
                </p>
              </div>
              <p className="text-label-sm uppercase tracking-[0.15em] text-on-surface-variant">
                Order {session.orderId} · {formatInr(session.amountInr)}
              </p>

              <div className="w-full space-y-3 pt-2">
                <button
                  onClick={() => setPhase("select")}
                  className="w-full py-3.5 px-6 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] font-medium hover:bg-secondary transition-colors inline-flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4 stroke-[1.5]" />
                  Retry Payment
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3.5 px-6 border border-outline-variant bg-surface-container-lowest text-primary text-label-md uppercase tracking-[0.2em] font-medium hover:border-primary transition-colors"
                >
                  Return to Checkout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Gateway Footer */}
        <div className="px-5 sm:px-6 pb-5 sm:pb-6">
          <div className="flex items-center justify-center gap-2 pt-4 border-t border-surface-variant text-label-sm text-on-surface-variant">
            <CheckCircle2 className="w-3.5 h-3.5 text-secondary stroke-[1.5]" />
            <span className="uppercase tracking-[0.15em]">
              Demo Gateway · NF FRAGRANCE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
