import PublicHeader from "./components/PublicHeader";
// Import icons for the new sections
import {
  Truck,
  Recycle,
  BarChart3,
  MapPin,
  Smile,
  CheckCircle,
} from "lucide-react";
import Link from "next/link"; // Import Link

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900 text-gray-900 dark:text-gray-100 overflow-x-hidden">
      <PublicHeader />

      <main
        className="
    min-h-screen
    flex flex-col items-center justify-center text-center px-6
    bg-gradient-to-b
    from-green-200 via-sky-200 to-blue-200
    dark:from-gray-950 dark:via-gray-900 dark:to-gray-800
    transition-colors duration-700
  "
      >
        <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight leading-tight mb-6">
          SafiSiti Keeps Our Cities <br />
          <span
            className="
        bg-clip-text text-transparent
        bg-gradient-to-r from-blue-700 via-sky-500 to-green-500
        dark:from-blue-400 dark:via-sky-300 dark:to-green-300
      "
          >
            Cleaner & Smarter
          </span>
        </h1>

        <p className="max-w-2xl text-xl sm:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
          Manage waste collection efficiently, connect communities, and build a
          sustainable future with{" "}
          <span className="font-semibold text-blue-700 dark:text-blue-400">
            SafiSiti.
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/docs"
            className="
        px-8 py-4 text-lg rounded-2xl
        border border-gray-400/40 dark:border-gray-600
        bg-white/50 dark:bg-gray-800/40
        backdrop-blur-sm
        hover:bg-white/70 dark:hover:bg-gray-800/60
        text-gray-800 dark:text-gray-200
        shadow-md hover:shadow-lg
        transition-all duration-200
      "
          >
            Learn More
          </Link>
        </div>
      </main>

      {/* Decorative Gradient Glow (Moved to root) */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 
                     w-[700px] h-[700px] 
                     bg-blue-500/20 blur-[160px] dark:bg-blue-400/10"
        ></div>
      </div>

      {/* --- NEW SECTION: Key Features --- */}
      <section className="py-24 bg-white dark:bg-gray-900 z-10 relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md border dark:border-gray-700">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 flex items-center justify-center rounded-full mb-4">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Optimized Routes</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Smart routing for collection trucks to save fuel and time.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md border dark:border-gray-700">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 flex items-center justify-center rounded-full mb-4">
                <Recycle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Waste Sorting</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Easy tracking and management of sorted recyclables.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-md border dark:border-gray-700">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 flex items-center justify-center rounded-full mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Data Analytics</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Actionable insights from your city's waste generation data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: How It Works --- */}
      <section className="py-24 bg-gray-50 dark:bg-gray-950 z-10 relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-16">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-between space-y-12 md:space-y-0 md:space-x-8">
            {/* Step 1 */}
            <div className="flex-1 text-center flex flex-col items-center">
              <span className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                <MapPin className="w-12 h-12" />
              </span>
              <h3 className="text-xl font-semibold mb-2">1. Register Point</h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-xs">
                Waste collectors register collection points on the platform.
              </p>
            </div>
            {/* Step 2 */}
            <div className="flex-1 text-center flex flex-col items-center">
              <span className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                <Smile className="w-12 h-12" />
              </span>
              <h3 className="text-xl font-semibold mb-2">2. Engage Citizens</h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-xs">
                Citizens are notified and bring their sorted waste.
              </p>
            </div>
            {/* Step 3 */}
            <div className="flex-1 text-center flex flex-col items-center">
              <span className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                <CheckCircle className="w-12 h-12" />
              </span>
              <h3 className="text-xl font-semibold mb-2">
                3. Collect & Reward
              </h3>
              <p className="text-gray-600 dark:text-gray-300 max-w-xs">
                Waste is collected, data is logged, and cities get cleaner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: Footer --- */}
      <footer className="py-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-400 relative z-10 bg-white dark:bg-gray-900">
        <p>&copy; {new Date().getFullYear()} SafiSiti. All rights reserved.</p>
      </footer>
    </div>
  );
}
