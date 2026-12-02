import "@/App.css";
import "lenis/dist/lenis.css";
import { useCallback, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import useLenis from "@/hooks/useLenis";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GrowthJourney from "@/components/GrowthJourney";
import SensoryRoom from "@/components/SensoryRoom";
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import Workflow from "@/components/Workflow";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import { DEFAULT_AGE_GROUP } from "@/data/ages";

function Landing() {
    // The age chosen on the hero ruler drives the milestone section below it.
    const [age, setAge] = useState(DEFAULT_AGE_GROUP);
    const selectAge = useCallback((id, opts = {}) => {
        setAge(id);
        if (opts.scroll) {
            document.getElementById("tumbuh-kembang")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, []);

    return (
        <div className="min-h-screen bg-paper text-yamet-ink" data-testid="landing-root">
            <Navbar />
            <main>
                <Hero activeAge={age} onSelectAge={selectAge} />
                <GrowthJourney activeAge={age} onSelectAge={selectAge} />
                <SensoryRoom />
                <Gallery />
                <Services />
                <Workflow />
                <Testimonials />
                <FAQ />
                <Contact />
            </main>
            <Footer />
            <FloatingWhatsapp />
            <Toaster
                position="top-center"
                closeButton
                toastOptions={{
                    style: { fontFamily: "Gabarito, system-ui, sans-serif", borderRadius: "18px", fontSize: "1rem" },
                }}
            />
        </div>
    );
}

function App() {
    useLenis();
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Landing />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
