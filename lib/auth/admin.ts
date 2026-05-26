import { redirect } from "next/navigation";

export function getAdminAllowlist() {
  return (process.env.ADMIN_EMAILS ?? "").split(",").map((v) => v.trim().toLowerCase()).filter(Boolean);
}

export function assertAdminByEmail(email?: string | null) {
  if (!email) redirect("/login");
  const allowed = getAdminAllowlist();
  if (!allowed.includes(email.toLowerCase())) redirect("/access-denied");
  return email;
}
