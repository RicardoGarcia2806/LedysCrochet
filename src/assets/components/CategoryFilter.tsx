interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="mb-12">
      <h2 className="text-center text-gray-900 mb-6">Categorías</h2>
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-6 py-3 rounded-full transition-all duration-300 ${
              selectedCategory === category
                ? "bg-rose-600 text-white shadow-lg scale-105"
                : "bg-white text-gray-700 hover:bg-rose-50 hover:text-rose-600 shadow-sm"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
