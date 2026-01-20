import { useState } from "react";
import { useCart } from "../context/useCart";




const product = [
    {
        id:1,
        name:"Laptop",
        price:5000
    },
    {
        id:2,
        name:"Desktop",
        price:2000
    }
];

export default function ProductList(){
    const {dispatch} = useCart();
    const [selected,setSelected] = useState<number | null>(null);

    return (
     <div>
        <h2>Product</h2>
         {
            product.map(p=>(
               <div key={p.id}>
              <span>{p.name} - {p.price}</span>
              <button onClick={()=>{
                setSelected(p.id);
                dispatch({type:"ADD",payload:p})
              }}>
                Add
              </button>
                </div>
            ))
         }
         <p>Last selected product ID: {selected}</p>
     </div>
    );
}

