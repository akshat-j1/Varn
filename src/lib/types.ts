export type Seller = {
  id: string;
  owner_id: string;
  slug: string;
  shop_name: string;
  whatsapp: string;
};

export type Product = {
  id: string;
  seller_id: string;
  code: string;
  name: string;
  category: string;
  weight_g: number;
  purity: string;
  huid: string;
  available: boolean;
  created_at: string;
};

export type Photo = {
  id: string;
  product_id: string;
  path: string;
  width: number;
  height: number;
  sort: number;
};
