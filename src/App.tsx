import { FaPlane } from 'react-icons/fa';
import { ServicesList } from './components/ServicesList';
import { HeaderCart } from './components/HeaderCart';
import { useCart } from './hooks/useCart';
import { mockServices } from './data/mockData';

function App() {
  const { selectedServices, totalPrice, addService, removeService, updateQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    clearCart(); // Clear cart on successful checkout
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <FaPlane className="w-4 h-4" />
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                АвиаСервис Плюс
              </h1>
            </div>

            <HeaderCart
              selectedServices={selectedServices}
              totalPrice={totalPrice}
              onRemoveService={removeService}
              onUpdateQuantity={updateQuantity}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <ServicesList
          services={mockServices}
          selectedServices={selectedServices}
          onAddService={addService}
        />
      </main>


      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2026 АвиаСервис Плюс. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
