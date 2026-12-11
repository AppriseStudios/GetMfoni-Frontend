import AuthRouteNotice from "@/components/auth/shared/AuthRouteNotice";

export default function ForgotPasswordPage() {
  return (
    <AuthRouteNotice
      title="Password reset unavailable"
      message="The password reset flow is not available yet. Return to sign in to continue."
    />
  );
}
