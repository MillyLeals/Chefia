import { Link } from "react-router-dom"
import { motion } from "framer-motion"

export function RecipeCard({ recipe }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4 flex flex-col justify-between h-40">
        <h3 className="font-semibold text-slate-800 line-clamp-2">
          {recipe.title}
        </h3>

        <Link
          to={`/recipe/${recipe.id}`}
          className="mt-4 text-center bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition"
        >
          Ver receita
        </Link>
      </div>
    </motion.div>
  )
}
