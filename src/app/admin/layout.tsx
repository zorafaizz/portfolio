import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySessionToken } from "@/lib/cms-server";

export const metadata: Metadata = {
  title: "FAIZ.SYS // Root CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;

  if (!verifySessionToken(token)) {
    redirect("/login");
  }

  return <>{children}</>;
}
