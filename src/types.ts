export interface Show {
  id?: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  state: string;
  status: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image_url: string;
  images?: string[] | null;
  gallery?: string[] | null;
  created_at?: string;
}
