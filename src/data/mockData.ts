import type { Service } from '../types/index';

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'Дополнительное место для ног',
    price: 2500,
    oldPrice: 3000,
    description: 'Увеличенное пространство для комфорта во время полета',
    category: 'Комфорт',
    isPopular: true
  },
  {
    id: '2',
    name: 'Бизнес-класс питание',
    price: 1800,
    oldPrice: 2200,
    description: 'Вкусное питание премиум-класса',
    category: 'Питание',
    isPopular: true
  },
  {
    id: '3',
    name: 'Приоритетная посадка',
    price: 1200,
    description: 'Посадка в самолет в первую очередь',
    category: 'Удобства'
  },
  {
    id: '4',
    name: 'Дополнительный багаж (10 кг)',
    price: 3000,
    description: 'Дополнительное место для багажа',
    category: 'Багаж',
    isPopular: true,
    discount: {
      type: 'bulk',
      minQuantity: 2,
      percentage: 10,
      description: 'Скидка 10% при покупке от двух'
    }
  },
  {
    id: '5',
    name: 'Комфортное место у окна',
    price: 1500,
    description: 'Гарантированное место у иллюминатора',
    category: 'Комфорт'
  },
  {
    id: '6',
    name: 'Вегетарианское питание',
    price: 800,
    description: 'Специальное вегетарианское меню',
    category: 'Питание'
  },
  {
    id: '7',
    name: 'Скоростная регистрация',
    price: 3500,
    oldPrice: 4200,
    description: 'Быстрая онлайн-регистрация без очередей',
    category: 'Удобства',
    isPopular: true
  },
  {
    id: '8',
    name: 'Премиум развлечения',
    price: 2200,
    description: 'Расширенный пакет развлекательных программ',
    category: 'Развлечения'
  }
];
