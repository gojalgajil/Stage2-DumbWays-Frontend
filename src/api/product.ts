export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  category: string;
  image: string;
};

const products: Product[] = [
    {
    id: 1,
    name: "Bor",
    price: 350000,
    stock: 12,
    category: "Hand Tools",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1278",
  },
    {
    id: 2,
    name: "Palu",
    price: 75000,
    stock: 10,
    category: "Hand Tools",
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
    {
    id: 3,
    name: "Vacuum Cleaner",
    price: 200000,
    stock: 10,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },
  {
    id: 4,
    name: "Hair Dryer",
    price: 170000,
    stock: 10,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1621607511490-c15010fe989c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  },

]

export async function fetchProducts(): Promise <Product[]> {
    return new Promise ((resolve) => {
        setTimeout(() => resolve(products),800);
    });
}