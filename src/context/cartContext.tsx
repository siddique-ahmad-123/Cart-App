import { createContext, useReducer, type ReactNode } from "react";



export interface Product {
    id:number;
    name:string;
    price:number;
}

type CartState = {
  item : Product[];
}

type Action = |{type:"ADD"; payload: Product} | {type:"REMOVE"; payload:number}

interface CartContextType {
    state:CartState;
    dispatch: React.Dispatch<Action>
}

const cartReducer = (state: CartState, action: Action): CartState => {
    switch(action.type){
      case "ADD":
        return {
          item:[...state.item,action.payload]
        };

      case "REMOVE":
        return {
            item:state.item.filter(item => item.id !== action.payload)
        }

        default:
      return state;
         
    }
}


// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) =>{
    const [state, dispatch] = useReducer(cartReducer,{item:[]});

    return (
    <CartContext.Provider value={{state,dispatch}}>
      {children} 
    </CartContext.Provider>
    );
}