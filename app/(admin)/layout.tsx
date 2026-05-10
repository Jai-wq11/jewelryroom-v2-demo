import { AdminShell } from "@/components/admin/AdminShell";
import { AdminAIAssist } from "@/components/v2/AdminAIAssist";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminShell>{children}</AdminShell>
      <AdminAIAssist />
    </>
  );
}
