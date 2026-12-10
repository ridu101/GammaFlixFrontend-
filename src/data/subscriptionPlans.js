import { CONTENT_ARTWORK, LIVE_TV_ARTWORK } from "./artwork.js";

/**
 * Configurable demo subscription packages for GammaFlix 2.0 Phase 1.
 * Prices are stored numerically without hardcoding an unconfirmed currency symbol.
 */
export const SUBSCRIPTION_CURRENCY_LABEL = "";

export const SUBSCRIPTION_PLANS = [
  {
    id: "plan-tv-package",
    name: "TV Package",
    price: 30,
    period: "month",
    currency: SUBSCRIPTION_CURRENCY_LABEL,
    image: LIVE_TV_ARTWORK[0],
    badge: "Live TV Access",
    highlight: false,
    description: "Essential Live TV streaming across sports, news, music, kids, and entertainment.",
    benefits: [
      "Full access to Live TV channel categories",
      "Watch on mobile, tablet & web browser",
      "HD broadcast quality (demo)",
      "Simple monthly demo tier",
    ],
  },
  {
    id: "plan-ultimate-entertainment",
    name: "Ultimate Entertainment Package",
    price: 50,
    period: "month",
    currency: SUBSCRIPTION_CURRENCY_LABEL,
    image: CONTENT_ARTWORK[0],
    badge: "Complete Access",
    highlight: true,
    description: "Everything in TV Package plus Dramas, Bangla Movies, Action, Sports & Kids Cartoons.",
    benefits: [
      "All Live TV channels + full Movies & Dramas library",
      "Sports highlights & Kids trending cartoons",
      "4K / Full HD adaptive demo streaming",
      "Priority access to upcoming Series & News launches",
    ],
  },
];
