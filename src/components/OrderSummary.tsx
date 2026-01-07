interface SelectedService {
  id: string;
  name: string;
  price: number;
  description?: string;
  category?: string;
  quantity: number;
}
import { FiTrash2, FiShoppingCart } from 'react-icons/fi';

interface OrderSummaryProps {
  selectedServices: SelectedService[];
  totalPrice: number;
  onRemoveService: (serviceId: string) => void;
  onCheckout: () => void;
}

export const OrderSummary = ({
  selectedServices,
  totalPrice,
  onRemoveService,
  onCheckout
}: OrderSummaryProps) => {
  if (selectedServices.length === 0) {
    return (
      <div className="card text-center py-8">
        <FiShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Корзина пуста
        </h3>
        <p className="text-gray-600">
          Выберите услуги из списка выше
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <FiShoppingCart className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-bold text-gray-900">
          Итого ({selectedServices.length})
        </h3>
      </div>

      <div className="space-y-4 mb-6">
        {selectedServices.map((service) => (
          <div
            key={`${service.id}-${service.quantity}`}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
          >
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{service.name}</h4>
              <p className="text-sm text-gray-600">
                {service.price.toLocaleString('ru-RU')} ₽ × {service.quantity}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-900">
                {(service.price * service.quantity).toLocaleString('ru-RU')} ₽
              </span>
              <button
                onClick={() => onRemoveService(service.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                title="Удалить услугу"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg font-semibold text-gray-900">Общая сумма:</span>
          <span className="text-2xl font-bold text-blue-600">
            {totalPrice.toLocaleString('ru-RU')} ₽
          </span>
        </div>

        <button
          onClick={onCheckout}
          className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2"
        >
          <FiShoppingCart className="w-5 h-5" />
          Оформить заказ
        </button>
      </div>
    </div>
  );
};
