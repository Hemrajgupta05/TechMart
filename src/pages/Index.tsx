import { SearchAndFilter } from '@/components/SearchAndFilter';
import { ProductGrid } from '@/components/ProductGrid';
import { AddProductForm } from '@/components/AddProductForm';
import { ShoppingCart } from '@/components/ShoppingCart';
import { ShoppingBag } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-hero text-white shadow-soft">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-8 w-8" />
              <div>
                <h1 className="text-3xl font-bold">TechMart</h1>
                <p className="text-white/80">Discover Amazing Products</p>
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
