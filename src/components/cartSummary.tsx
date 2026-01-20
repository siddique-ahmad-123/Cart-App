import { useMemo } from "react";
import { useCart } from "../context/useCart";


export default function CartSummary () {
    const {state , dispatch} = useCart();

    const totalPrice = useMemo(()=> {
        console.log("Calculating total...");
        return state.item.reduce((sum,item) => sum + item.price,0);
    },[state.item]);

    return (
       <div>
        <h2>Cart</h2>
        {state.item.map(item => (
            <div key={item.id}>
              <span>{item.name}</span>
              <button onClick={()=>{
                dispatch({type:"REMOVE",payload:item.id})
              }}>Remove</button>
            </div>
        ))}
        <h3>Total Price : {totalPrice}</h3>
       </div>
    );
}