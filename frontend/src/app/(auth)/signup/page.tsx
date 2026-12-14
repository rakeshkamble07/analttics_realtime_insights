import AuthShell from "@/features/auth/AuthShell";
import SignupBrandPanel from "@/features/auth/SignupBrandPanel";
import SignupForm from "@/features/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthShell leftPanel={<SignupBrandPanel />}>
      <SignupForm />
    </AuthShell>
  );
}
