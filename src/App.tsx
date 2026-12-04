import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import type { Product } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function ContactRouteWrapper() {
  const location = useLocation();
  return <ContactPage key={location.key} />;
}

export function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const navigate = useNavigate();

  const handleEnquireFromModal = (product: Product) => {
    const productInterest = `${product.name} (${product.composition})`;
    setSelectedProduct(null);
    navigate('/contact', { state: { productInterest } });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F7F8F7] text-slate-900">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onSelectProduct={setSelectedProduct} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage onSelectProduct={setSelectedProduct} />} />
          <Route path="/contact" element={<ContactRouteWrapper />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <ScrollToTopButton />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={handleEnquireFromModal}
      />
    </div>
  );
}

export default App;
