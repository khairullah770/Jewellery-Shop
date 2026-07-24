export type Role = "admin" | "customer";

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  createdAt?: string;
}

export interface CategoryItem {
  id?: string;
  name: string;
  slug?: string;
  image: string;
  description?: string;
  createdAt?: string;
}

export interface SubcategoryItem {
  id?: string;
  name: string;
  slug?: string;
  categoryId?: string;
  categoryName?: string;
  createdAt?: string;
}

export interface ProductItem {
  id?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  categoryId?: string;
  subcategory: string;
  subcategoryId?: string;
  material?: string;
  images: string[];
  stock: number;
  featured: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface CollectionItem {
  name: string;
  slug: string;
  description: string;
  image: string;
  label: string;
}
