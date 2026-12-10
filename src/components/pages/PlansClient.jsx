"use client";

import { Check, Monitor, Shield } from "lucide-react";
import { subscriptionService } from "@/services/subscriptionService.js";
import { useLibraryStore } from "@/store/useLibraryStore.js";
import { useAuthStore } from "@/store/useAuthStore.js";
import { useUIStore } from "@/store/useUIStore.js";

export default function PlansClient({ plans = [] }) {
  const selectedPlanId = useLibraryStore((s) => s.selectedPlanId);
  const setSelectedPlanId = useLibraryStore((s) => s.setSelectedPlanId);
  const updateProfileInfo = useAuthStore((s) => s.updateProfileInfo);
  const addToast = useUIStore((s) => s.addToast);

  const handleSelectPlan = async (plan) => {
    await subscriptionService.selectDemoPlan(plan.id);
    setSelectedPlanId(plan.id);
    updateProfileInfo({ plan: `${plan.name} (${plan.quality})` });
    addToast(`Demo ${plan.name} plan activated locally`, "success");
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-24 pb-20">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold text-[#ED1C24] mb-2">Flexible Streaming Tiers</p>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight [text-wrap:balance]">
            Choose Your GammaFlix Plan
          </h1>
          <p className="text-sm sm:text-base text-[#A3A3A3] mt-3">
            Clearly labeled demo subscription selection — no real payment or billing is processed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const isActive = selectedPlanId === plan.id;
            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition-all ${
                  plan.highlight || isActive
                    ? "bg-[#191919] border-[#ED1C24] shadow-[0_20px_50px_rgba(237,28,36,0.22)]"
                    : "bg-[#111111] border-white/12 hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-semibold text-[#ED1C24]">{plan.badge}</span>
                    {isActive && (
                      <span className="text-xs font-semibold text-white bg-[#ED1C24] px-2.5 py-0.5 rounded-md">
                        Active Demo
                      </span>
                    )}
                  </div>

                  <h2 className="font-display font-bold text-2xl text-white">{plan.name}</h2>
                  <div className="mt-3 mb-6 flex items-baseline gap-1">
                    <span className="font-display font-extrabold text-4xl text-white font-mono-num">
                      {plan.price}
                    </span>
                    <span className="text-sm text-[#A3A3A3]">/ {plan.period}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#080808]/80 border border-white/10 mb-6 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#A3A3A3]">Video Quality</span>
                      <span className="text-white font-semibold">{plan.quality}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#A3A3A3]">Concurrent Screens</span>
                      <span className="text-white font-semibold">{plan.screens}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                      <span className="text-[#A3A3A3] inline-flex items-center gap-1">
                        <Monitor className="w-3.5 h-3.5" /> Devices
                      </span>
                      <span className="text-[#F2F2F2]/90 text-right">{plan.devices}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#F2F2F2]/90">
                        <Check className="w-4 h-4 text-[#ED1C24] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#ED1C24]/15 border border-[#ED1C24]/60 text-white"
                      : "bg-[#ED1C24] hover:bg-[#B5121B] text-white"
                  }`}
                >
                  {isActive ? "Selected (Demo Plan)" : `Select ${plan.name} (Demo)`}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-10 p-4 rounded-xl bg-[#111111] border border-white/12 flex items-center justify-center gap-2 text-xs text-[#A3A3A3] text-center">
          <Shield className="w-4 h-4 text-[#ED1C24] shrink-0" />
          <span>
            Demo Subscription Notice: Selecting a plan updates your local browser demo profile without charging any payment method.
          </span>
        </div>
      </div>
    </div>
  );
}
