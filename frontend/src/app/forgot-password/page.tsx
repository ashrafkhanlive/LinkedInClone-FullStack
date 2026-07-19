import { SimpleAuthPage } from "@/features/auth/simple-auth-page";

export default function Page() {
  return (
    <SimpleAuthPage
      title="Forgot password"
      description="Enter your email and the API will send reset instructions when connected."
      button="Send reset link"
    />
  );
}
