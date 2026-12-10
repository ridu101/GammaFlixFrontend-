import { subscriptionService } from "@/services/subscriptionService.js";
import SubscriptionPackages from "@/components/subscription/SubscriptionPackages.jsx";

export const metadata = {
  title: "Subscription Packages",
  description: "Compare GammaFlix TV Package and Ultimate Entertainment Package demo plans.",
};

export default async function PlansPage() {
  const plans = await subscriptionService.getPlans();
  return <SubscriptionPackages plans={plans} />;
}
