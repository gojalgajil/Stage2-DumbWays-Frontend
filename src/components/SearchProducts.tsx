import { useEffect, useState } from "react";
import { fetchProducts } from "../api/product";

function useDebounce<T>(value:T, delay:number){
    const [debounceValue, setDebounceValue] = useState(value)

    useEffect(() => {
        const handler = setTimeout(() => setDebounceValue(value), delay)
        return () => clearTimeout(handler)
    }, [value, delay])

    return debounceValue;
}

export function SearchProducts(){
    const [productInput, setProductInput] = useState("")
    const [productData, setProductData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const debounceSearch = useDebounce(productInput, 1000)

    useEffect(() =>{
            setLoading(true);

    fetchProducts().then((data) => {
        // filter produk berdasarkan nama
        const filtered = data.filter((item) =>
        item.name.toLowerCase().includes(debounceSearch.toLowerCase()));
      setProductData(filtered);
      setLoading(false);
    });   
    }, [debounceSearch]);

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setProductInput(e.target.value)
    }

    return (
    <>
    <div style={{ textAlign: "center", marginTop: "20px" }}>
    <h1>Product Search</h1>
    <input 
    type="text" 
    placeholder="enter product name" 
    value={productInput} 
    onChange={handleOnChange}
    style={{
          padding: "10px",
          width: "250px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px",
        }}/>

    {loading && <p>Loading...</p>}

    {!loading && productData.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            padding: "20px",
          }}
        >
          {productData.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
              <h3>{p.name}</h3>
              <p>{p.category}</p>
              <p>Rp {p.price.toLocaleString("id-ID")}</p>
              <p>Stock: {p.stock}</p>
            </div>
          ))}
        </div>
      )}

      {!loading && productData.length === 0 && (
        <p>Tidak ada produk ditemukan.</p>
      )}

    </div>
    </>
    );
}