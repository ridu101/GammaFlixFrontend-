"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Info, X } from "lucide-react";
import { useUIStore } from "@/store/useUIStore.js";

export default function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);
  const dismissToast = useUIStore((s) => s.dismissToast);

  return (
    <div
      className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-[#191919]/95 backdrop-blur-md border border-white/12 shadow-2xl text-sm text-white"
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-[#ED1C24] shrink-0" />
            ) : (
              <Info className="w-4 h-4 text-white/80 shrink-0" />
            )}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="p-1 text-white/60 hover:text-white rounded-md transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
