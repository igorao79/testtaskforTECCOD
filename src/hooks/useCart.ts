import { useState, useCallback } from 'react';
import type { Service, SelectedService } from '../types/index';

export const useCart = () => {
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

  const addService = useCallback((service: Service) => {
    setSelectedServices(prev => {
      const existingService = prev.find(s => s.id === service.id);

      if (existingService) {
        // Если услуга уже в корзине, увеличиваем количество
        return prev.map(s =>
          s.id === service.id
            ? { ...s, quantity: s.quantity + 1 }
            : s
        );
      } else {
        // Добавляем новую услугу
        return [...prev, { ...service, quantity: 1 }];
      }
    });
  }, []);

  const removeService = useCallback((serviceId: string) => {
    setSelectedServices(prev => prev.filter(s => s.id !== serviceId));
  }, []);

  const updateQuantity = useCallback((serviceId: string, quantity: number) => {
    setSelectedServices(prev =>
      prev.map(s =>
        s.id === serviceId
          ? { ...s, quantity: Math.max(1, quantity) }
          : s
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setSelectedServices([]);
  }, []);

  const totalPrice = selectedServices.reduce(
    (sum, service) => {
      let price = service.price;
      if (service.discount && service.quantity >= (service.discount.minQuantity || 0)) {
        if (service.discount.type === 'percentage' && service.discount.percentage) {
          price = service.price * (1 - service.discount.percentage / 100);
        }
      }
      return sum + (price * service.quantity);
    },
    0
  );

  const totalItems = selectedServices.reduce(
    (sum, service) => sum + service.quantity,
    0
  );

  return {
    selectedServices,
    totalPrice,
    totalItems,
    addService,
    removeService,
    updateQuantity,
    clearCart
  };
};
