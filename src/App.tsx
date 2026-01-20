import CartSummary from "./components/cartSummary";
import ProductList from "./components/productList";


export default function App() {
  return (
    <>
      <h1>Mini Cart App</h1>
      <ProductList />
      <CartSummary />
    </>
  );
}
