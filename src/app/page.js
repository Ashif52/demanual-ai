// src/app/page.js (Next.js 13+)
import { redirect } from "next/navigation";

export default function HomePage() {
  // Redirect to signup page
  redirect("/auth/signup");
}
