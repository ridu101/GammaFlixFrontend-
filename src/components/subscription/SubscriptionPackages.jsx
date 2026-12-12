"use client";

import Image from "next/image";
import { Check, Crown } from "lucide-react";
import { subscriptionService } from "@/services/subscriptionService.js";
import { useUserStore } from "@/store/userStore.js";
import { useUIStore } from "@/store/useUIStore.js";

export default function SubscriptionPackages({ plans = [] }) {
  const selectedPlanId = useUserStore((s) => s.selectedPlanId);
  const setActiveMembership = useUserStore((s) => s.setActiveMembership);
  const addToast = useUIStore((s) => s.addToast);

  const handleSubscribe = async (plan) => {
    const res = await subscriptionService.selectDemoPlan(plan.id);
    if (res?.plan) {
      setActiveMembership(res.plan);
      addToast(`${res.plan.name} selected (Demo Mode)`, "success");
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-4xl mx-auto">
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#ED1C24]/25 bg-[#ED1C24]/[0.08] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F04A50]">
              <Crown className="h-3.5 w-3.5" />
              Subscription Packages
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Choose your <span className="text-[#ED1C24]">GammaFlix</span> package
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Demo plans only — no payment is processed.
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-px w-14 bg-gradient-to-r from-transparent via-[#ED1C24] to-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {plans.map((plan) => {
              const isSelected = selectedPlanId === plan.id;
              const priceDisplay = plan.currency
                ? `${plan.currency}${plan.price}`
                : `${plan.price}`;

              return (
                <div
                  key={plan.id}
                  className={`group rounded-2xl overflow-hidden flex flex-col border transition-all ${
                    plan.highlight || isSelected
                      ? "bg-[#191919] border-[#ED1C24] shadow-[0_20px_50px_rgba(237,28,36,0.2)]"
                      : "bg-[#111111] border-white/12 hover:border-white/25"
                  }`}
                >
                  {plan.image && (
                    <div className="relative h-36 sm:h-40 w-full overflow-hidden">
                      <Image
                        src={plan.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-xs font-semibold text-[#ED1C24]">
                          {plan.badge}
                        </span>
                        {isSelected && (
                          <span className="text-xs font-semibold text-white bg-[#ED1C24] px-2.5 py-0.5 rounded-md">
                            Active Demo
                          </span>
                        )}
                      </div>

                      <h2 className="font-display font-bold text-2xl text-white">
                        {plan.name}
                      </h2>

                      <div className="mt-3 mb-3 flex items-baseline gap-1.5">
                        <span className="font-display font-extrabold text-4xl text-white font-mono-num">
                          {priceDisplay}
                        </span>
                        <span className="text-sm text-[#A3A3A3]">/ {plan.period}</span>
                      </div>

                      {plan.description && (
                        <p className="text-xs sm:text-sm text-[#A3A3A3] mb-6">
                          {plan.description}
                        </p>
                      )}

                      <ul className="space-y-3 mb-8">
                        {(plan.benefits || []).map((benefit, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#F2F2F2]"
                          >
                            <Check className="w-4 h-4 text-[#ED1C24] shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSubscribe(plan)}
                      className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                        isSelected
                          ? "bg-white/12 text-white border border-white/20"
                          : "bg-[#ED1C24] hover:bg-[#B5121B] text-white shadow-[0_6px_20px_rgba(237,28,36,0.3)]"
                      }`}
                    >
                      {isSelected ? "Selected (Demo)" : "Subscribe"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
