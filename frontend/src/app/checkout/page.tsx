"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { formatInr } from "@/lib/utils";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  generateOrderReference,
  PaymentPreference,
} from "@/lib/whatsapp";
import { ShieldCheck, Truck, PackageCheck, PackageSearch } from "lucide-react";

interface WhatsappState {
  status: "opened" | "blocked";
  url: string;
}

export default function CheckoutPage() {
  const { items, subtotalInr } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<PaymentPreference>("cod");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    addressLine1: "",
    landmark: "",
    city: "",
    state: "Maharashtra",
    pincode: "",
    whatsappOptIn: true,
  });

  const [whatsappState, setWhatsappState] = useState<WhatsappState | null>(null);

  const indianStates = [
    "Andhra Pradesh",
    "Delhi",
    "Gujarat",
    "Karnataka",
    "Kerala",
    "Maharashtra",
    "Punjab",
    "Rajasthan",
    "Tamil Nadu",
    "Telangana",
    "Uttar Pradesh",
    "West Bengal",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderReference = generateOrderReference();
    const message = buildOrderMessage(
      orderReference,
      {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        addressLine1: formData.addressLine1,
        landmark: formData.landmark,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      },
      items.map((item) => ({
        name: item.product.name,
        sizeMl: item.variant.sizeMl,
        quantity: item.quantity,
        priceInr: item.variant.priceInr,
      })),
      subtotalInr,
      paymentMethod
    );

    const url = buildWhatsAppUrl(message);
    const win = window.open(url, "_blank");
    if (win) {
      try {
        win.opener = null;
      } catch {
        // noop
      }
      setWhatsappState({ status: "opened", url });
    } else {
      setWhatsappState({ status: "blocked", url });
    }
  };

  const inputClass =
    "w-full p-3 bg-surface-container-lowest border border-outline-variant text-body-md text-primary focus:outline-none focus:border-primary transition-colors";

  const labelClass =
    "text-label-sm uppercase tracking-wider text-on-surface-variant block mb-1";

  return (
    <main className="flex-1 max-w-[1440px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
      {/* Header */}
      <div className="flex items-center gap-2 text-label-sm uppercase tracking-widest text-on-surface-variant mb-8">
        <Link href="/cart" className="hover:text-primary">
          Bag
        </Link>
        <span>/</span>
        <span className="text-primary font-medium">Checkout</span>
      </div>

      <header className="mb-space-xl">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
          <span className="text-label-sm uppercase tracking-[0.25em] text-on-surface-variant">
            Final Step · Dispatch Across India
          </span>
        </div>
        <h1 className="text-display-lg-mobile md:text-display-lg uppercase tracking-wider text-on-surface font-serif font-normal">
          Checkout
        </h1>
      </header>

      {items.length === 0 ? (
        <div className="p-8 md:p-12 bg-surface-container-low border border-surface-variant text-center max-w-xl mx-auto space-y-4">
          <PackageSearch className="w-12 h-12 text-secondary mx-auto stroke-[1.5]" />
          <h2 className="text-headline-lg text-primary font-serif font-normal">
            Your bag is empty
          </h2>
          <p className="text-body-md text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Add a fragrance to your bag before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-2 py-3 px-8 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] hover:bg-secondary transition-colors"
          >
            Explore the Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* 1. Contact */}
              <div className="p-6 bg-surface-container-lowest border border-surface-variant space-y-4">
                <h2 className="text-label-md uppercase tracking-[0.2em] text-primary font-medium border-b border-outline-variant pb-3">
                  1. Contact Information
                </h2>

                <div className="space-y-3">
                  <div>
                    <label className={labelClass} htmlFor="fullName">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={labelClass} htmlFor="phone">
                        Indian Mobile (+91) *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        pattern="[0-9]{10}"
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="email">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="whatsappOptIn"
                      checked={formData.whatsappOptIn}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          whatsappOptIn: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-primary"
                    />
                    <label
                      htmlFor="whatsappOptIn"
                      className="text-label-sm text-on-surface-variant cursor-pointer"
                    >
                      Receive dispatch updates and tracking via WhatsApp
                    </label>
                  </div>
                </div>
              </div>

              {/* 2. Shipping */}
              <div className="p-6 bg-surface-container-lowest border border-surface-variant space-y-4">
                <h2 className="text-label-md uppercase tracking-[0.2em] text-primary font-medium border-b border-outline-variant pb-3">
                  2. Shipping Address Across India
                </h2>

                <div className="space-y-3">
                  <div>
                    <label className={labelClass} htmlFor="addressLine1">
                      Street Address / Apartment / Suite *
                    </label>
                    <input
                      id="addressLine1"
                      type="text"
                      required
                      placeholder="Flat, building, street"
                      value={formData.addressLine1}
                      onChange={(e) =>
                        setFormData({ ...formData, addressLine1: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="landmark">
                      Landmark (optional)
                    </label>
                    <input
                      id="landmark"
                      type="text"
                      placeholder="Nearby landmark"
                      value={formData.landmark}
                      onChange={(e) =>
                        setFormData({ ...formData, landmark: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={labelClass} htmlFor="city">
                        City *
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="state">
                        State *
                      </label>
                      <select
                        id="state"
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        className={inputClass}
                      >
                        {indianStates.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="pincode">
                        PIN Code *
                      </label>
                      <input
                        id="pincode"
                        type="text"
                        required
                        pattern="[1-9][0-9]{5}"
                        placeholder="6-digit PIN"
                        value={formData.pincode}
                        onChange={(e) =>
                          setFormData({ ...formData, pincode: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Payment Preference */}
              <div className="p-6 bg-surface-container-lowest border border-surface-variant space-y-4">
                <h2 className="text-label-md uppercase tracking-[0.2em] text-primary font-medium border-b border-outline-variant pb-3">
                  3. Payment Preference
                </h2>

                <div className="space-y-3">
                  <div
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-4 border cursor-pointer transition-all ${
                      paymentMethod === "cod"
                        ? "border-primary bg-surface-container-low"
                        : "border-outline-variant bg-surface-container-lowest hover:border-outline"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "cod"}
                        readOnly
                        className="accent-primary"
                      />
                      <span className="text-label-md uppercase tracking-wider font-medium text-primary">
                        Cash on Delivery (COD)
                      </span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant mt-2 pl-5">
                      Pay in cash when your order reaches you.
                    </p>
                  </div>

                  <div
                    onClick={() => setPaymentMethod("online")}
                    className={`p-4 border cursor-pointer transition-all ${
                      paymentMethod === "online"
                        ? "border-primary bg-surface-container-low"
                        : "border-outline-variant bg-surface-container-lowest hover:border-outline"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "online"}
                          readOnly
                          className="accent-primary"
                        />
                        <span className="text-label-md uppercase tracking-wider font-medium text-primary">
                          Online Payment
                        </span>
                      </div>
                      <span className="text-label-sm text-secondary font-medium uppercase tracking-widest text-right">
                        Payment Link to Be Shared
                      </span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant mt-2 pl-5">
                      We&apos;ll share a payment link on WhatsApp after you place
                      your order. Nothing is charged now.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] font-medium hover:bg-secondary transition-colors"
              >
                Continue to WhatsApp · {formatInr(subtotalInr)}
              </button>

              {whatsappState && (
                <div
                  className={`p-5 border ${
                    whatsappState.status === "blocked"
                      ? "border-error bg-error/5"
                      : "border-surface-variant bg-surface-container-low"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {whatsappState.status === "opened" ? (
                    <p className="text-body-sm text-on-surface-variant leading-relaxed">
                      WhatsApp has been opened with your order summary — press Send
                      there to place your order. Your bag stays saved until you do.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-body-sm text-primary leading-relaxed">
                        Your browser blocked the WhatsApp pop-up. Use the button
                        below to open your order message — everything you entered
                        is still here.
                      </p>
                      <a
                        href={whatsappState.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full py-3.5 px-6 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] font-medium text-center hover:bg-secondary transition-colors"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-surface-container-low border border-surface-variant space-y-6 sticky top-32">
              <div className="flex items-center justify-between pb-4 border-b border-surface-variant">
                <h2 className="text-label-md uppercase tracking-[0.2em] text-primary font-medium">
                  Your Order ({items.length})
                </h2>
                <ShieldCheck className="w-5 h-5 text-secondary stroke-[1.5]" />
              </div>

              <div className="divide-y divide-outline-variant max-h-80 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-16 bg-surface-container flex-shrink-0 overflow-hidden">
                        <Image
                          src={item.product.heroImage}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <h4 className="text-body-md text-primary font-medium">
                          {item.product.name}
                        </h4>
                        <span className="text-label-sm text-on-surface-variant">
                          {item.quantity}x {item.variant.sizeMl}ml
                        </span>
                      </div>
                    </div>
                    <span className="text-body-md text-primary font-medium">
                      {formatInr(item.variant.priceInr * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-outline-variant text-body-md">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="text-primary font-medium">
                    {formatInr(subtotalInr)}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping across India</span>
                  <span className="text-label-sm font-medium uppercase tracking-wider">
                    At checkout
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant flex justify-between items-center">
                <span className="text-label-md uppercase tracking-wider text-primary font-medium">
                  Total Amount
                </span>
                <span className="text-headline-lg text-primary font-serif font-normal">
                  {formatInr(subtotalInr)}
                </span>
              </div>

              {/* Trust Seals */}
              <div className="pt-4 border-t border-outline-variant space-y-3 text-label-sm text-on-surface-variant tracking-wider">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-[18px] h-[18px] text-secondary stroke-[1.5]" />
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-3">
                  <Truck className="w-[18px] h-[18px] text-secondary stroke-[1.5]" />
                  <span>Shipping across India</span>
                </div>
                <div className="flex items-center gap-3">
                  <PackageCheck className="w-[18px] h-[18px] text-secondary stroke-[1.5]" />
                  <span>Packed at our atelier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
