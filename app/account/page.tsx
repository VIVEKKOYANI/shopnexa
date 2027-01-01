
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AccountContent from "@/components/auth/AccountContent";

export default function AccountPage() {
  return (
    <>
      <Navbar />
      <main>
        <AccountContent />
      </main>
      <Footer />
    </>
  );
}
