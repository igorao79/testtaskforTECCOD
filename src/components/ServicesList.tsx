import { useState, useMemo } from 'react';
import { ServiceCard } from './ServiceCard';
import type { Service, SelectedService } from '../types/index';
import React from 'react';

interface ServicesListProps {
  services: Service[];
  selectedServices: SelectedService[];
  onAddService: (service: Service) => void;
  onClear?: () => void;
}

type FilterType = 'all' | 'comfort' | 'food' | 'convenience' | 'entertainment';

export const ServicesList = ({ services, selectedServices, onAddService }: ServicesListProps) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [clearKey, setClearKey] = useState(0);

  // Сбрасываем счетчики кнопок когда корзина пуста
  React.useEffect(() => {
    if (selectedServices.length === 0 && clearKey === 0) {
      setClearKey(prev => prev + 1);
    } else if (selectedServices.length > 0 && clearKey > 0) {
      setClearKey(0);
    }
  }, [selectedServices.length, clearKey]);

  const isServiceSelected = (serviceId: string) => {
    return selectedServices.some(selected => selected.id === serviceId);
  };

  const getServiceQuantity = (serviceId: string) => {
    const selectedService = selectedServices.find(selected => selected.id === serviceId);
    return selectedService ? selectedService.quantity : 0;
  };

  // Расчет минимальной высоты контейнера для поддержания одинакового размера страницы
  const containerMinHeight = useMemo(() => {
    // Находим максимальное количество услуг в любой категории
    const categoryCounts: Record<string, number> = {};
    services.forEach(service => {
      const category = service.category || 'Другое';
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
    });

    const maxInCategory = Math.max(...Object.values(categoryCounts));
    const totalServices = services.length;

    // Используем максимальное из: максимум в категории или общее количество услуг
    const targetCount = Math.max(maxInCategory, totalServices);

    // Рассчитываем минимальную высоту (примерно 200px на карточку + отступы)
    // 4 колонки на больших экранах, 2 на средних, 1 на маленьких
    const rowsOnLarge = Math.ceil(targetCount / 4);

    // Используем высоту для больших экранов как базовую
    return rowsOnLarge * 280 + 100; // 280px на ряд + отступы
  }, [services]);

  // Фильтрация услуг
  const filteredServices = useMemo(() => {
    if (activeFilter === 'all') {
      // Структурированный порядок: популярные вперед, затем по категориям
      const popularServices = services.filter(service => service.isPopular);
      const regularServices = services.filter(service => !service.isPopular);

      // Группируем регулярные услуги по категориям для лучшей структуры
      const groupedByCategory: Record<string, Service[]> = {};
      regularServices.forEach(service => {
        const category = service.category || 'Другое';
        if (!groupedByCategory[category]) {
          groupedByCategory[category] = [];
        }
        groupedByCategory[category].push(service);
      });

      // Собираем в порядок: популярные + комфорт + питание + удобства + развлечения + остальные
      const orderedServices: Service[] = [...popularServices];
      ['Комфорт', 'Питание', 'Удобства', 'Развлечения'].forEach(category => {
        if (groupedByCategory[category]) {
          orderedServices.push(...groupedByCategory[category]);
        }
      });

      // Добавляем остальные категории
      Object.keys(groupedByCategory).forEach(category => {
        if (!['Комфорт', 'Питание', 'Удобства', 'Развлечения'].includes(category)) {
          orderedServices.push(...groupedByCategory[category]);
        }
      });

      return orderedServices;
    }

    // Фильтрация по категориям
    const categoryMap: Record<FilterType, string> = {
      comfort: 'Комфорт',
      food: 'Питание',
      convenience: 'Удобства',
      entertainment: 'Развлечения',
      all: ''
    };

    return services.filter(service =>
      service.category === categoryMap[activeFilter]
    );
  }, [services, activeFilter]);

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'comfort', label: 'Комфорт' },
    { key: 'food', label: 'Питание' },
    { key: 'convenience', label: 'Удобства' },
    { key: 'entertainment', label: 'Развлечения' }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="text-center mb-6 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Дополнительные услуги для авиапассажиров
        </h2>
        <p className="text-gray-600 text-base md:text-lg mb-4">
          Выберите дополнительные услуги для комфортного путешествия
        </p>

        {/* Фильтры */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                activeFilter === filter.key
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 place-items-start"
        style={{ minHeight: `${containerMinHeight}px` }}
      >
        {filteredServices.map((service) => (
          <ServiceCard
            key={`${service.id}-${clearKey}`}
            service={service}
            onAdd={onAddService}
            isSelected={isServiceSelected(service.id)}
            quantity={getServiceQuantity(service.id)}
          />
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12 col-span-full">
          <p className="text-gray-500 text-lg">
            {activeFilter === 'all' ? 'Услуги временно недоступны' : `Нет услуг в категории ${filters.find(f => f.key === activeFilter)?.label}`}
          </p>
        </div>
      )}
    </div>
  );
};
