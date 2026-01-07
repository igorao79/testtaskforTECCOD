import { useState, useMemo } from 'react';
import { FaShoppingCart, FaPlus, FaMinus, FaPlane } from 'react-icons/fa';
import type { SelectedService } from '../types/index';

interface HeaderCartProps {
  selectedServices: SelectedService[];
  totalPrice: number;
  onRemoveService: (serviceId: string) => void;
  onUpdateQuantity: (serviceId: string, quantity: number) => void;
  onCheckout: () => void;
}

export const HeaderCart = ({
  selectedServices,
  totalPrice,
  onRemoveService,
  onUpdateQuantity,
  onCheckout
}: HeaderCartProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Группировка товаров по категориям с учетом скидок
  const groupedServices = useMemo(() => {
    const groups: Record<string, SelectedService[]> = {};

    selectedServices.forEach(service => {
      const category = service.category || 'Другое';
      if (!groups[category]) {
        groups[category] = [];
      }

      // Расчет цены со скидкой
      let discountedPrice = service.price;
      if (service.discount && service.quantity >= (service.discount.minQuantity || 0)) {
        if (service.discount.type === 'percentage' && service.discount.percentage) {
          discountedPrice = service.price * (1 - service.discount.percentage / 100);
        } else if (service.discount.type === 'bulk' && service.discount.percentage) {
          discountedPrice = service.price * (1 - service.discount.percentage / 100);
        }
      }

      groups[category].push({
        ...service,
        discountedPrice: discountedPrice !== service.price ? discountedPrice : undefined
      });
    });

    return groups;
  }, [selectedServices]);

  const totalItems = selectedServices.reduce((sum, service) => sum + service.quantity, 0);
  const displayTotalItems = totalItems > 10 ? '10+' : totalItems.toString();

  const handleCheckout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setIsModalOpen(false);
        onCheckout();
      }, 3000);
    }, 3000);
  };

  const handleIncreaseQuantity = (serviceId: string) => {
    const service = selectedServices.find(s => s.id === serviceId);
    if (service) {
      onUpdateQuantity(serviceId, service.quantity + 1);
    }
  };

  const handleDecreaseQuantity = (serviceId: string) => {
    const service = selectedServices.find(s => s.id === serviceId);
    if (service && service.quantity > 1) {
      onUpdateQuantity(serviceId, service.quantity - 1);
    }
  };

  const handleModalClose = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setIsModalOpen(false);
    }
  };

  return (
    <>
      {/* Cart Icon in Header */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
        title="Корзина"
      >
        <FaShoppingCart className="w-6 h-6" />

        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {/* Cart Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={handleModalClose}
        >
          <div className="bg-white rounded-xl max-w-md w-full max-h-[80vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Корзина ({displayTotalItems})
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content */}
            <div className="relative p-6 max-h-96 overflow-y-auto">
              {isLoading && (
                <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center z-10 rounded-t-xl">
                  <div className="loader"></div>
                </div>
              )}

              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPlane className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Заказ оформлен!
                  </h3>
                  <p className="text-gray-600">
                    Спасибо за использование наших услуг. Мы свяжемся с вами в ближайшее время.
                  </p>
                </div>
              ) : selectedServices.length === 0 ? (
                <div className="text-center py-8">
                  <FaShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Корзина пуста</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {Object.entries(groupedServices).map(([category, services]) => (
                    <div key={category} className="space-y-3">
                      <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide border-b border-gray-200 pb-2">
                        {category}
                      </h4>
                      <div className="space-y-3">
                        {services.map((service) => (
                    <div
                      key={`${service.id}-${service.quantity}`}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-gray-50 rounded-lg gap-3"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{service.name}</h4>
                        <p className="text-xs text-gray-600">
                          {service.price.toLocaleString('ru-RU')} ₽ × {service.quantity}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 w-full sm:w-auto">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDecreaseQuantity(service.id)}
                            className="w-6 h-6 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center"
                            disabled={service.quantity <= 1}
                          >
                            <FaMinus className="w-2.5 h-2.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">
                            {service.quantity}
                          </span>
                          <button
                            onClick={() => handleIncreaseQuantity(service.id)}
                            className="w-6 h-6 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center"
                          >
                            <FaPlus className="w-2.5 h-2.5" />
                          </button>
                        </div>

                        <div className="text-right min-w-[80px]">
                          {service.discountedPrice ? (
                            <div className="flex flex-col items-end">
                              <span className="text-xs text-gray-500 line-through">
                                {(service.price * service.quantity).toLocaleString('ru-RU')} ₽
                              </span>
                              <span className="font-semibold text-orange-600 text-sm">
                                {(service.discountedPrice * service.quantity).toLocaleString('ru-RU')} ₽
                              </span>
                            </div>
                          ) : (
                            <span className="font-semibold text-gray-900 text-sm">
                              {(service.price * service.quantity).toLocaleString('ru-RU')} ₽
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => onRemoveService(service.id)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded"
                          title="Удалить"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            {selectedServices.length > 0 && !isSuccess && (
              <div className="border-t p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold text-gray-900">Итого:</span>
                  <span className="text-xl font-bold text-blue-600">
                    {totalPrice.toLocaleString('ru-RU')} ₽
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Оформить заказ
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
