import AuthShell from "@/features/auth/AuthShell";
import LoginBrandPanel from "@/features/auth/LoginBrandPanel";
import ForgotPasswordForm from "@/features/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthShell leftPanel={<LoginBrandPanel />}>
      <ForgotPasswordForm />
    </AuthShell>
  );
}
