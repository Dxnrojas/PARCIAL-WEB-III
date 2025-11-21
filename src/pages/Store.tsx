import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useEffect, useState } from "react";
import { saveProducts } from "../redux/slices/productSlices";

const Store = () => {
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.products.products);
  const [isLoading, setIsLoading] = useState(true);
  console.log(isLoading, products);
  
  useEffect(() => {
    const getProducts = async () => {
      try {
        const datos = await fetch('https://fakestoreapi.com/products?limit=20').then((res) => res.json());
        dispatch(saveProducts(datos))
      } catch (error) {
        console.log("error", error);
      } finally {
        setIsLoading(false)
      }
    }
    getProducts();
  }, [])



  return (
    <>
      {isLoading ? <p>Cargando</p> : 
      (products.map((product) => 
        <div key= {product.id}>
          <img src= {product.image}/>
          <p>Title: {product.title}</p>
          <p>Price: {product.price}</p>
          <p>Category: {product.category}</p>
          <p>Description: {product.description}</p>
        </div>
      ))}
    </>
  );
};

export default Store;
