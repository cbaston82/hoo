import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import BrandStory from "@/components/BrandStory";
import LifestyleBanner from "@/components/LifestyleBanner";
import FeaturedCategories from "@/components/FeaturedCategories";
import Community from "@/components/Community";
import EmailSignup from "@/components/EmailSignup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedCollection />
        <BrandStory />
        <LifestyleBanner />
        <FeaturedCategories />
        <Community />
        <EmailSignup />
      </main>
      <Footer />
    </>
  );
}
