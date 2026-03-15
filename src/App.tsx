import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, 
  Search, 
  ChefHat, 
  Info, 
  Activity, 
  Heart, 
  ArrowRight,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { getVeganRecipes, getVeganFact, Recipe } from './services/geminiService';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [fact, setFact] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [healthStatus, setHealthStatus] = useState<any>(null);

  useEffect(() => {
    loadInitialData();
    checkHealth();
  }, []);

  const loadInitialData = async () => {
    const initialFact = await getVeganFact();
    setFact(initialFact);
  };

  const checkHealth = async () => {
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setHealthStatus(data);
    } catch (e) {
      console.error("Health check failed");
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    const results = await getVeganRecipes(searchQuery);
    setRecipes(results);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e5e7eb] px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#5A5A40] p-2 rounded-lg">
              <Leaf className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-[#2c2c2c]">VeganLife</h1>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6b7280]">
            <a href="#" className="hover:text-[#5A5A40] transition-colors">Recipes</a>
            <a href="#" className="hover:text-[#5A5A40] transition-colors">Facts</a>
            <a href="#" className="hover:text-[#5A5A40] transition-colors">Community</a>
          </nav>

          <div className="flex items-center gap-4">
            {healthStatus && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-medium">
                <CheckCircle2 className="w-3 h-3" />
                API: {healthStatus.status}
              </div>
            )}
            <button className="bg-[#5A5A40] text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-[#4a4a34] transition-colors">
              Join Us
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 px-6 overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-bold uppercase tracking-widest mb-6">
                Sustainable Living
              </span>
              <h2 className="text-5xl md:text-7xl serif font-medium leading-tight mb-8">
                Discover the Power of <br />
                <span className="italic text-[#5A5A40]">Plant-Based</span> Nutrition
              </h2>
              <p className="text-lg text-[#6b7280] max-w-2xl mx-auto mb-10 leading-relaxed">
                Explore delicious vegan recipes, learn fascinating facts, and join a community 
                dedicated to a healthier planet and a more compassionate world.
              </p>
            </motion.div>

            <motion.form 
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative max-w-xl mx-auto"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for recipes (e.g., 'pasta', 'breakfast')..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[#e5e7eb] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 focus:border-[#5A5A40] transition-all bg-white shadow-sm text-lg"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ca3af] w-5 h-5" />
              <button 
                type="submit"
                disabled={loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#5A5A40] text-white p-2.5 rounded-xl hover:bg-[#4a4a34] transition-colors disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
              </button>
            </motion.form>
          </div>

          {/* Background Elements */}
          <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
            <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-40" />
          </div>
        </section>

        {/* Recipes Section */}
        <section className="py-20 px-6 bg-[#f9f8f4]">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h3 className="text-3xl serif font-medium mb-2">Featured Recipes</h3>
                <p className="text-[#6b7280]">Handpicked plant-based delights for your kitchen.</p>
              </div>
              <button className="text-[#5A5A40] font-medium flex items-center gap-1 hover:underline">
                View all <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {recipes.length > 0 ? (
                  recipes.map((recipe, idx) => (
                    <motion.div
                      key={recipe.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                      className="bg-white rounded-3xl p-8 border border-[#e5e7eb] hover:shadow-xl transition-all group"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="bg-emerald-50 p-3 rounded-2xl text-emerald-600">
                          <ChefHat className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] font-bold uppercase tracking-wider">
                          {recipe.difficulty}
                        </span>
                      </div>
                      <h4 className="text-xl font-semibold mb-3 group-hover:text-[#5A5A40] transition-colors">{recipe.title}</h4>
                      <p className="text-sm text-[#6b7280] mb-6 flex items-center gap-1.5">
                        <Activity className="w-4 h-4" /> {recipe.prepTime}
                      </p>
                      
                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-[#9ca3af] mb-2">Ingredients</p>
                          <ul className="text-sm text-[#4b5563] space-y-1">
                            {recipe.ingredients.slice(0, 3).map((ing, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <div className="w-1 h-1 bg-[#5A5A40] rounded-full" /> {ing}
                              </li>
                            ))}
                            {recipe.ingredients.length > 3 && (
                              <li className="text-[#9ca3af] italic">+{recipe.ingredients.length - 3} more...</li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  // Placeholder cards
                  [1, 2, 3].map((i) => (
                    <div key={i} className="bg-white/50 rounded-3xl p-8 border border-dashed border-[#d1d5db] flex flex-col items-center justify-center text-center min-h-[300px]">
                      <div className="w-12 h-12 bg-[#f3f4f6] rounded-full mb-4" />
                      <div className="h-4 w-32 bg-[#f3f4f6] rounded mb-2" />
                      <div className="h-3 w-24 bg-[#f3f4f6] rounded" />
                    </div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Fact Section */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto bg-[#5A5A40] rounded-[40px] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <Info className="w-6 h-6 text-emerald-300" />
                <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-200">Did you know?</span>
              </div>
              <blockquote className="text-3xl md:text-5xl serif italic leading-tight mb-12">
                "{fact}"
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-rose-300" />
                </div>
                <div>
                  <p className="font-medium">Vegan Fact of the Day</p>
                  <p className="text-sm text-white/60">Powered by Gemini AI</p>
                </div>
              </div>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-64 h-64 border border-white/10 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-white/10 rounded-full" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e5e7eb] py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-[#5A5A40] p-2 rounded-lg">
                <Leaf className="text-white w-5 h-5" />
              </div>
              <h1 className="text-xl font-semibold tracking-tight text-[#2c2c2c]">VeganLife</h1>
            </div>
            <p className="text-[#6b7280] max-w-sm mb-8">
              Empowering your journey towards a sustainable and compassionate lifestyle through 
              plant-based nutrition and community.
            </p>
            <div className="flex gap-4">
              {/* Social icons placeholder */}
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-[#f3f4f6] hover:bg-[#e5e7eb] transition-colors cursor-pointer" />
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6">Explore</h5>
            <ul className="space-y-4 text-sm text-[#6b7280]">
              <li><a href="#" className="hover:text-[#5A5A40]">Recipes</a></li>
              <li><a href="#" className="hover:text-[#5A5A40]">Nutrition Guide</a></li>
              <li><a href="#" className="hover:text-[#5A5A40]">Vegan Facts</a></li>
              <li><a href="#" className="hover:text-[#5A5A40]">Sustainability</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6">DevOps Practice</h5>
            <ul className="space-y-4 text-sm text-[#6b7280]">
              <li><a href="/api/health" className="hover:text-[#5A5A40]">Health Check API</a></li>
              <li><a href="/api/stats" className="hover:text-[#5A5A40]">Metrics API</a></li>
              <li><span className="text-emerald-600 font-medium">v1.0.0-stable</span></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#f3f4f6] flex flex-col md:row justify-between items-center gap-4 text-xs text-[#9ca3af]">
          <p>© 2026 VeganLife Hub. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#5A5A40]">Privacy Policy</a>
            <a href="#" className="hover:text-[#5A5A40]">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
