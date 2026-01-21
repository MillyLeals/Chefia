import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

export function RecipeDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        )
        const data = await response.json()
        setRecipe(data.meals ? data.meals[0] : null)
      } catch (error) {
        console.error("Erro ao buscar receita:", error)
        setRecipe(null)
      } finally {
        setLoading(false)
      }
    }

    fetchRecipe()
  }, [id])

  if (loading) {
    return (
      <div className="text-center mt-20 text-lg text-gray-500 animate-pulse">
        Carregando receita...
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="text-center mt-20 text-lg text-gray-500">
        Receita não encontrada.
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-lg p-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 mb-8 text-orange-500 font-semibold px-5 py-3 border border-orange-300 rounded-lg hover:bg-orange-50 transition"
        >
          ← Voltar
        </button>

        <h1 className="text-4xl font-bold mb-8 text-gray-800">{recipe.strMeal}</h1>

        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-80 object-cover rounded-xl mb-10 shadow-sm"
        />

        <section className="mb-10">
          <h2 className="text-3xl font-semibold mb-4 text-gray-800">Ingredientes</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            {Array.from({ length: 20 }).map((_, index) => {
              const ingredient = recipe[`strIngredient${index + 1}`]
              const measure = recipe[`strMeasure${index + 1}`]
              if (!ingredient) return null
              return (
                <li key={index}>
                  {ingredient} {measure && `- ${measure}`}
                </li>
              )
            })}
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-4 text-gray-800">Modo de Preparo</h2>
          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
            {recipe.strInstructions}
          </p>
        </section>
      </div>
    </div>
  )
}
