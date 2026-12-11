import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { title: { default: "Safarly admin", template: "%s · Safarly admin" }, robots: { index: false, follow: false } };

/* Every admin page reads the sign-in cookie, so it renders per request behind this boundary. */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="admin min-h-screen bg-[#f3f5f7] text-[#0b1c28]">
      <Suspense fallback={<p className="p-10 text-sm text-[#5f707c]">Loading…</p>}>{children}</Suspense>
    </div>
  );
}
