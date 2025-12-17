import useGetAllJobs from "@/hooks/useGetAllJobs";
import JobCarousel from "../CategoryCarousel";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import LatestJobs from "../LatestJobs";
import MiddleSection from "../MiddleSection";
import Navbar from "../shared/Navbar";

const Home = () => {
  useGetAllJobs();
  return (
    <div>
      <Navbar />
      <HeroSection />
      <MiddleSection />
      <JobCarousel />
      <LatestJobs />
      <Footer />
    </div>
  );
};

export default Home;
