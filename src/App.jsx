import MachineLearning from "./components/MachineLearning";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import RecentWorks from "./components/RecentWorks";
import Services from "./components/Services";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <RecentWorks />
        <MachineLearning />
        <Services />
      </main>
      <Footer />
    </MotionConfig>
  );
}
