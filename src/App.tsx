import ProductCard from "./components/ProductCard";
import { SearchProducts } from "./components/SearchProducts";

function App() {
  return (
    <div className="p-6">
      {/* Judul */}
      <h1 className="text-5xl font-extrabold text-blue-600 mb-8 text-center">
        WARMINDO
      </h1>
    
    <SearchProducts/>

    {/* <div className="p-6 flex gap-6 flex-wrap">
      <ProductCard
        name="Nasi Goreng"
        price={20000}
        image="https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1025"
      />
      <ProductCard
        name="Es Teh"
        price={5000}
        image="https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764"
      />
      <ProductCard
        name="Bakso"
        price={15000}
        image="https://images.unsplash.com/photo-1687425973269-af0d62587769?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
      />
    </div> */}
    </div>
  );
}

export default App;
