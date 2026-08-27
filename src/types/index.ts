export type CuisineType = 
  | 'Indian'
  | 'Biryani'
  | 'Burgers'
  | 'Pizza'
  | 'Italian'
  | 'Chinese'
  | 'Healthy Food'
  | 'Desserts'
  | 'Beverages'
  | 'Fast Food'
  | 'Chicken';

export type FoodCategory = 
  | 'Pizza'
  | 'Burgers'
  | 'Biryani'
  | 'Chicken'
  | 'Chinese'
  | 'Healthy Food'
  | 'Desserts'
  | 'Beverages'
  | 'Starters'
  | 'Main Course'
  | 'Recommended';

export interface FoodItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: FoodCategory;
  cuisine: CuisineType;
  isVeg: boolean;
  isBestseller?: boolean;
  isSpicy?: boolean;
  rating?: number;
  ratingCount?: number;
  available: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  tagline: string;
  image: string;
  coverImage: string;
  cuisines: CuisineType[];
  rating: number;
  ratingCount: number;
  deliveryTime: string; // e.g. "25-30 min"
  deliveryTimeMinutes: number;
  deliveryFee: number; // in ₹
  minOrder: number;
  distance: string; // e.g. "2.4 km"
  distanceKm: number;
  location: string;
  address: string;
  isOpen: boolean;
  isPromoted?: boolean;
  offerText?: string; // e.g. "50% OFF up to ₹100"
  featuredFoodImages: string[];
}

export interface CartItem {
  food: FoodItem;
  quantity: number;
  selectedOptions?: string[];
  itemTotal: number;
}

export interface Address {
  id: string;
  type: 'Home' | 'Work' | 'Other';
  name: string;
  phone: string;
  flat: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export type OrderStatus = 
  | 'Confirmed'
  | 'Preparing'
  | 'Picked Up'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface Order {
  id: string; // e.g. "FR10245"
  userId: string;
  userName: string;
  userPhone: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantAddress: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  couponCode?: string;
  taxes: number;
  total: number;
  deliveryAddress: Address;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  status: OrderStatus;
  estimatedDeliveryTime: string;
  estimatedMinutesRemaining: number;
  riderName?: string;
  riderPhone?: string;
  riderPhoto?: string;
  currentLat?: number;
  currentLng?: number;
  createdAt: string;
  deliveredAt?: string;
}

export interface Offer {
  id: string;
  title: string;
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_delivery';
  discountValue: number; // 50 for 50%, 100 for ₹100
  minOrderValue: number;
  maxDiscount?: number;
  description: string;
  badge: string;
  expiryDate: string;
  iconName?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  addresses: Address[];
  role: 'customer' | 'admin';
  joinedDate: string;
  walletBalance: number;
}

export interface FilterState {
  searchQuery: string;
  category?: FoodCategory | 'All';
  cuisines: CuisineType[];
  ratingMin: number;
  deliveryTimeMax: number;
  maxPrice: number;
  vegOnly: boolean;
  offersOnly: boolean;
  sortBy: 'recommended' | 'rating' | 'deliveryTime' | 'priceAsc' | 'priceDesc';
  distanceMax: number;
}
