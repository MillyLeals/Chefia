import { motion } from "framer-motion"

export function SearchBar({ value, onChange, onSearch }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto mt-16 text-center"
    >
      <h2 className="text-3xl font-bold text-slate-800 mb-4">
        O que vamos cozinhar hoje?
      </h2>

      <p className="text-slate-500 mb-8">
        Digite um ingrediente ou prato
      </p>

      <div className="flex gap-2 bg-white p-2 rounded-xl shadow-md">
        <input
          type="text"
          placeholder="Ex: frango, bolo, massa..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          className="flex-1 px-4 py-3 rounded-lg outline-none text-slate-700"
        />

        <button
          onClick={onSearch}
          className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition"
        >
          Buscar
        </button>
      </div>
    </motion.div>
  )
}
