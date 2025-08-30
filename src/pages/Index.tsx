import { SearchAndFilter } from '@/components/SearchAndFilter';
import { ProductGrid } from '@/components/ProductGrid';
import { AddProductForm } from '@/components/AddProductForm';
import { ShoppingCart } from '@/components/ShoppingCart';
import { ShoppingBag } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero text-white shadow-soft relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-20 right-20 w-24 h-24 bg-white rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-10 left-1/4 w-20 h-20 bg-white rounded-full blur-xl animate-pulse delay-2000"></div>
        </div>
        
        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 group">
              <div className="p-2 bg-white/20 rounded-full backdrop-blur-sm transition-all duration-300 group-hover:bg-white/30 group-hover:scale-110">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-lg">
                  TechMart
                </h1>
                <p className="text-white/90 font-medium">Discover Amazing Products</p>
              </div>
            </div>
            <AddProductForm />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <SearchAndFilter />
        <ProductGrid />
      </main>

      {/* Shopping Cart */}
      <ShoppingCart />
    </div>
  );
};

export default Index;
