import AuthShell from "@/features/auth/AuthShell";
import LoginBrandPanel from "@/features/auth/LoginBrandPanel";
import LoginForm from "@/features/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell leftPanel={<LoginBrandPanel />}>
      <LoginForm />
    </AuthShell>
  );
}
