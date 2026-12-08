import { useState } from "react";


const Products = () =>{
    const[products, setProducts] = useState([]);
    const loadPoducts = async () => {
        try{
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data);
        console.log(data);
    }catch (error) {
        console.error("Error:", error);
    }
    };
    useEffect(() => {
        loadProducts();
    },[]);


    return{
    <>
    <h1>Total {products.total}products found</h1>
    </>
};
};
export default Products;