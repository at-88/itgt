export interface IUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
}

export interface IProduct {
  id: number;
  title: string;        
  brand: string;        
  sku: string;          
  rating: number;       
  price: number;        
  thumbnail: string;    
}

export interface IProductResponse {
  products: IProduct[];
  total: number;
  skip: number;
  limit: number;
}

export interface ILoginResponse extends IUser {}