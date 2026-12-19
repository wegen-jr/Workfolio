import AuthLayout from "@/components/auth/authLayout"
import RegisterForm from "@/components/auth/registrationForm"
export default function register() {
  return (
    <div>
      <AuthLayout
        mode="register"
      >
        <RegisterForm />
      </AuthLayout>
    </div>
  )
}
