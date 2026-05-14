import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Arena } from "@/components/sections/Arena";
import { Consoles } from "@/components/sections/Consoles";
import { Racing } from "@/components/sections/Racing";
import { Tournaments } from "@/components/sections/Tournaments";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TRON Gaming Zone — Premium Cyberpunk Esports Arena in Faisalabad" },
      { name: "description", content: "PS5, Xbox Series S, 200Hz gaming PCs, racing simulators and live tournaments. Faisalabad's most immersive neon-lit gaming arena. Open till 1 AM." },
      { property: "og:title", content: "TRON Gaming Zone — Enter The Grid" },
      { property: "og:description", content: "Premium cyberpunk gaming arena in Faisalabad — consoles, racing sims, esports tournaments." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Arena />
      <Consoles />
      <Racing />
      <Tournaments />
      <Contact />
      <Footer />
    </main>
  );
}
