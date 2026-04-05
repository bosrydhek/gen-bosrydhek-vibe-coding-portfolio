import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import CurrentWork from "@/components/CurrentWork";
import Portfolio from "@/components/Portfolio";
import Support from "@/components/Support";
import LinksAndPosts from "@/components/LinksAndPosts";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <CurrentWork />
        <Portfolio />
        <Support />
        <LinksAndPosts />
        <Contact />
      </main>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'hsl(240 5% 7%)',
            border: '1px solid hsl(240 4% 16%)',
            color: 'hsl(0 0% 93%)',
            fontFamily: 'Inter, sans-serif',
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
