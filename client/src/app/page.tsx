import Footer from "@/app/footer";
import Header from "@/app/header";
import Home_Page from "@/app/home_page";
import { Toaster } from "sonner";


export default function Home() {
  return (
    <>
      <Toaster />
      <Header />
      <Home_Page />
      <Footer />
    </>
  );
}
