export interface Service {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  description?: string;
  category?: string;
  isPopular?: boolean;
  discount?: {
    type: 'bulk' | 'percentage';
    minQuantity?: number;
    percentage?: number;
    description: string;
  };
  isPlaceholder?: boolean;
}

export interface SelectedService extends Service {
  quantity: number;
  discountedPrice?: number;
}

export interface OrderSummary {
  services: SelectedService[];
  totalPrice: number;
}
