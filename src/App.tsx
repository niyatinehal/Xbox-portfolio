import React from "react";
import { Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "./components/Header";
import WelcomeSection from "./components/WelcomeSection";
import TileCard from "./components/TileCard";
import BackgroundEffects from "./components/BackgroundEffects";
import Footer from "./components/Footer";
import { User, FolderOpen, Settings } from "lucide-react";

// Import pages
import ProfilePage from "./profile/page";
import ProjectsPage from "./projects/page";
import SettingsPage from "./settings/page";

function App() {
  const tiles = [
    {
      title: "About",
      description: "Experience, strengths & approach",
      icon: User,
      link: "/profile",
    },
    {
      title: "Work",
      description: "Selected products, dashboards & launches",
      icon: FolderOpen,
      link: "/projects",
    },
    {
      title: "Contact",
      description: "Availability, links & intro call",
      icon: Settings,
      link: "/settings",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white overflow-hidden relative">
      <BackgroundEffects />

      <div className="relative z-10">
        <Header />

        <Routes>
          {/* Home route - shows tiles */}
          <Route
            path="/"
            element={
              <main className="px-8 py-12">
                <WelcomeSection />
                <motion.section
                  id="tiles"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="max-w-7xl mx-auto"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tiles.map((tile, index) => (
                      <TileCard
                        key={tile.title}
                        title={tile.title}
                        description={tile.description}
                        icon={tile.icon}
                        link={tile.link}
                        index={index}
                      />
                    ))}
                  </div>
                </motion.section>

                {/* XP Footer */}
                <motion.footer
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                  className="text-center mt-20 pb-12"
                >
                  <div className="inline-block px-8 py-4 bg-gray-900/50 backdrop-blur-md rounded-2xl border border-gray-700/50">
                    <p className="text-gray-400 text-lg">
                      Current XP:{" "}
                      <span className="text-lime-400 font-bold">2,847</span> |
                      Next Level:{" "}
                      <span className="text-lime-400 font-bold">3,000</span>
                    </p>
                    <div className="mt-3 w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "94.9%" }}
                        transition={{ duration: 2, delay: 2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-lime-400 to-green-500 rounded-full"
                      />
                    </div>
                  </div>
                </motion.footer>
              </main>
            }
          />

          {/* Sub-pages */}
          <Route
            path="/profile"
            element={<ProfilePage />}
          />
          <Route
            path="/projects"
            element={<ProjectsPage />}
          />
          <Route
            path="/settings"
            element={<SettingsPage />}
          />
        </Routes>

        <Footer />
      </div>
    </div>
  );
}

export default App;
