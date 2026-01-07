import { useState } from 'react';
import type { Service } from '../types/index';

interface ServiceCardProps {
  service: Service;
  onAdd: (service: Service) => void;
  isSelected?: boolean;
  quantity?: number;
}

export const ServiceCard = ({ service, onAdd, isSelected, quantity = 0 }: ServiceCardProps) => {
  const [clickCount, setClickCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleAddClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    setIsAnimating(true);

    // Сбрасываем анимацию через 300мс
    setTimeout(() => setIsAnimating(false), 300);

    onAdd(service);
  };
  return (
    <div className={`relative bg-white rounded-xl shadow-lg p-3 border transition-all duration-200 hover:shadow-xl hover:scale-[1.02] w-full max-w-sm h-64 flex flex-col ${
      isSelected
        ? 'ring-2 ring-blue-500 ring-opacity-50 border-blue-200'
        : service.isPopular
          ? 'ring-2 ring-green-500 ring-opacity-50 border-green-200'
          : 'border-gray-100'
    }`}>

      {/* Выгодно бейдж */}
      {service.isPopular && (
        <div className="absolute -top-2 left-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          ВЫГОДНО
        </div>
      )}


      <div className="flex flex-col justify-between h-full">
        <div>
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 leading-tight flex-1">
              {service.name}
            </h3>
            {service.category && (
              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-medium ml-2 flex-shrink-0">
                {service.category}
              </span>
            )}
          </div>

          {service.description && (
            <p className="text-gray-600 text-base mb-3 leading-relaxed line-clamp-2">
              {service.description}
            </p>
          )}
        </div>

        <div className="mt-auto">
          {/* Скидка описание */}
          {service.discount && (
            <div className="text-xs text-orange-600 font-medium mb-2">
              {service.discount.description}
            </div>
          )}

          <div className="space-y-1">
            {service.isPopular && service.oldPrice && (
              <div className="text-sm text-gray-500 line-through">
                {service.oldPrice.toLocaleString('ru-RU')} ₽
              </div>
            )}
            <div className={`text-xl font-bold ${service.discount ? 'text-orange-600' : 'text-gray-900'}`}>
              {service.price.toLocaleString('ru-RU')} ₽
            </div>
            <button
              onClick={handleAddClick}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full ${
                isSelected
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              } ${isAnimating ? 'animate-pulse scale-105' : ''}`}
            >
              {isSelected
                ? quantity > 1
                  ? `Добавлено ${quantity}x`
                  : 'Добавлено'
                : clickCount > 1
                  ? `Добавить ${clickCount}x`
                  : 'Добавить'
              }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
