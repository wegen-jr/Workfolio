
import AuthLayout from "@/components/auth/authLayout";
import LoginForm from "@/components/auth/loginForm";

export default function LoginPage() {
  return (
    <AuthLayout mode="login">
      <LoginForm />
    </AuthLayout>
  );
}
