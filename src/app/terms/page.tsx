import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">Terms & Conditions</h1>
      <p className="mt-4 text-slate-600">
        By using the {siteConfig.name} website and services, you agree to these terms. For enquiries regarding orders and projects, please contact us directly.
      </p>
    </div>
  );
}
