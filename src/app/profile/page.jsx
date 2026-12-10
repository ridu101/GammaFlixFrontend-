import AccountOverview from "@/components/account/AccountOverview.jsx";

export const metadata = {
  title: "My Account",
  description: "View your GammaFlix account information, sign-in status, and membership details.",
};

export default function ProfilePage() {
  return <AccountOverview />;
}
