import { useState } from "react";
import { ProductCard } from "./assets/components/ProductCard";
import { CategoryFilter } from "./assets/components/CategoryFilter";
import { ShoppingBag, Search } from "lucide-react";
import logo from "./images/logo.jpg";
import cartera1 from "./images/cartera1.jpeg";
import cartera2 from "./images/cartera2.jpeg";
import cartera3 from "./images/cartera3.jpeg";
import cartera4 from "./images/cartera4.jpeg";

{
  /* Este es el inventario de la tienda*/
}
const products = [
  {
    id: 1,
    name: "Cartera de Cuero Clásica",
    price: 89.99,
    category: "Agotada",
    image: cartera1,
    description: "Elegante cartera de cuero genuino con acabado premium",
  },
  {
    id: 2,
    name: "Bolso de Diseñador",
    price: 129.99,
    category: "Diseñador",
    image: cartera2,
    description: "Sofisticado bolso de diseñador con detalles exclusivos",
  },
  {
    id: 3,
    name: "Bolso Cruzado",
    price: 64.99,
    category: "Casual",
    image: cartera3,
    description: "Práctico bolso cruzado ideal para el día a día",
  },
  {
    id: 4,
    name: "Bolso de Hombro",
    price: 74.99,
    category: "Casual",
    image: cartera4,
    description: "Versátil bolso de hombro con estilo moderno",
  },
  {
    id: 5,
    name: "Clutch de Noche",
    price: 49.99,
    category: "Fiesta",
    image:
      "https://images.unsplash.com/photo-1758817991388-54a98d456317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbHV0Y2glMjBiYWclMjBldmVuaW5nfGVufDF8fHx8MTc2NTQ4MjUwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Elegante clutch perfecto para eventos especiales",
  },
  {
    id: 6,
    name: "Tote Bag de Cuero",
    price: 94.99,
    category: "Cuero",
    image:
      "https://images.unsplash.com/photo-1760624294469-550753ec203a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3RlJTIwYmFnJTIwbGVhdGhlcnxlbnwxfHx8fDE3NjU0ODI1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Espacioso tote bag en cuero de alta calidad",
  },
  {
    id: 7,
    name: "Mini Bolso Tendencia",
    price: 54.99,
    category: "Diseñador",
    image:
      "https://images.unsplash.com/photo-1683921470299-b8f0f3331657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHB1cnNlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NjU0NjAxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Compacto y moderno mini bolso de moda",
  },
  {
    id: 8,
    name: "Cartera Ejecutiva",
    price: 99.99,
    category: "Cuero",
    image:
      "https://images.unsplash.com/photo-1691480150204-66dd1eb77391?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGhhbmRiYWclMjBsZWF0aGVyfGVufDF8fHx8MTc2NTQ4MjUwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Profesional y elegante para el trabajo",
  },
  {
    id: 9,
    name: "Bolso de Fiesta Dorado",
    price: 59.99,
    category: "Fiesta",
    image:
      "https://images.unsplash.com/photo-1758817991388-54a98d456317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbHV0Y2glMjBiYWclMjBldmVuaW5nfGVufDF8fHx8MTc2NTQ4MjUwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Brillante y sofisticado para ocasiones especiales",
  },
];

const categories = ["Todas", "Cuero", "Diseñador", "Casual", "Fiesta"];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "Todas" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logo} alt="logo" width="80px" height="50px" />
              <h1 className="text-rose-600">Ledys Crochet</h1>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-gray-600">
              <span>Envío Gratis en pedidos +$100</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-rose-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Descubre Tu Estilo Perfecto</h2>
          <p className="text-rose-100 max-w-2xl mx-auto mb-8">
            Explora nuestra exclusiva colección de carteras para mujer. Desde
            elegantes bolsos de cuero hasta modernos diseños de tendencia.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar carteras..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-600 mb-2">No se encontraron productos</h3>
            <p className="text-gray-500">
              Intenta con otros términos de búsqueda o categorías
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={logo} alt="logo" height="40px" width="40px" />
                <span>Ledys Crochet</span>
              </div>
              <p className="text-gray-400">
                Tu destino para carteras de alta calidad y diseño exclusivo.
              </p>
            </div>
            <div>
              <h3 className="mb-4">Contacto</h3>
              <p className="text-gray-400">
                Email:{" "}
                <a href="mailto:ledysrengifo09@gmail.com">
                  ledysrengifo09@gmail.com
                </a>
              </p>
              <p className="text-gray-400">
                Tel:{" "}
                <a
                  href="https://wa.me/584144768250?text=Hola!%20quisiera%20saber%20mas%20acerca%20de%20tus%20carteras"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +58 414 4768250
                </a>
              </p>
            </div>
            <div>
              <h3 className="mb-4">Horario</h3>
              <p className="text-gray-400">Lunes - Viernes: 9:00 - 18:00</p>
              <p className="text-gray-400">Sábado: 10:00 - 16:00</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 LedysCrochet. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
