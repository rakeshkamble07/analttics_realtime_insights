import AppLayout from "@/components/layout/DashboardLayout";
import DashboardAuthGuard from "@/features/auth/DashboardAuthGuard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardAuthGuard>
      <AppLayout>{children}</AppLayout>
    </DashboardAuthGuard>
  );
}