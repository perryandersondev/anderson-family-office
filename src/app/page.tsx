import { Metadata } from "next";
import Footer from "./components/footer/Footer";
import Index from "./components/Home/Index";
export const metadata: Metadata = {
  title: "Home - Anderson Family Office",
  description: "Home page of Anderson Family Office",
};
export default function Home() {

  return (
    <>
    <Index />
    <Footer />
    </>
    
  );
}