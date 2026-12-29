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
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Workflow from "@/components/Workflow";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import { DEFAULT_AGE_GROUP } from "@/data/ages";
import { NAV_LINKS } from "@/data/site";
import Formulir from "@/pages/Formulir";
import Karir from "@/pages/Karir";
import Pendaftaran from "@/pages/Pendaftaran";
import Privasi from "@/pages/Privasi";

function Landing() {
    // The age chosen on the hero ruler drives the milestone section below it.
    const [age, setAge] = useState(DEFAULT_AGE_GROUP);
    const selectAge = useCallback((id, opts = {}) => {
        setAge(id);
        if (opts.scroll) {
            document.getElementById("pilih-usia")?.scrollIntoView({ behavior: "smooth", block: "start" });
            document.getElementById(`tab-${id}`)?.focus({ preventScroll: true });
        }
    }, []);

    return (
        <div className="min-h-screen bg-paper text-yamet-ink" data-testid="landing-root">
            <a
                href="#tumbuh-kembang"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-yamet-ink focus:px-5 focus:py-3 focus:text-paper"
            >
                Lewati ke konten
            </a>
            <Navbar links={[...NAV_LINKS, { label: "Karir", href: "/karir/" }]} />
            <main>
                <Hero activeAge={age} onSelectAge={selectAge} />
                <GrowthJourney activeAge={age} onSelectAge={selectAge} />
                <SensoryRoom />
                <Gallery />
                <Marquee />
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
                    <Route path="/pendaftaran" element={<Pendaftaran />} />
                    <Route path="/formulir" element={<Formulir />} />
                    <Route path="/privasi" element={<Privasi />} />
                    <Route path="/karir" element={<Karir />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;
