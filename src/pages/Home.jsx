import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "../components/Header"
import { SearchBar } from "../components/SearchBar"
import { RecipeCard } from "../components/RecipeCard"
import { searchMeals } from "../services/mealApi"
import { translateToEnglish } from "../services/translateAI"

export function Home() {
  const [search, setSearch] = useState("")
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  async function handleSearch() {
    if (!search) return

    setLoading(true)
    setSearched(true)

    try {
      const query = await translateToEnglish(search)
      const results = await searchMeals(query)
      setRecipes(results)
    } catch (error) {
      console.error("Erro ao buscar receitas:", error)
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="px-6 pb-20">
        <SearchBar
          value={search}
          onChange={setSearch}
          onSearch={handleSearch}
        />

        {loading && (
          <p className="text-center mt-12 text-slate-500 animate-pulse">
            Procurando receitas deliciosas 🍳
          </p>
        )}

        {!loading && searched && recipes.length === 0 && (
          <p className="text-center mt-12 text-slate-500">
            Nenhuma receita encontrada 😢 <br />
            <span className="text-sm">
              Tente “chicken”, “cake” ou “pasta”
            </span>
          </p>
        )}

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-6xl mx-auto mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3"
        >
          {recipes.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={{
                id: recipe.idMeal,
                title: recipe.strMeal,
                image: recipe.strMealThumb,
              }}
            />
          ))}
        </motion.section>
      </main>
    </div>
  )
}
