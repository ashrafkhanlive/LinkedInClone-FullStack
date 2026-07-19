import { SimpleAuthPage } from "@/features/auth/simple-auth-page";

export default function Page() {
  return (
    <SimpleAuthPage
      title="Reset password"
      description="Paste your reset token and choose a new password."
      button="Reset password"
    />
  );
}
