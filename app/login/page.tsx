
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AuthForm from "@/components/auth/AuthForm";

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main>
        <AuthForm mode="login" />
      </main>
      <Footer />
    </>
  );
}
