import BasketCard from "../components/BasketCard";
import CheckoutSidebar from "../components/CheckoutSidebar";
import EmptyBasketCard from "../components/EmptyBasketCard";

import { useCart } from "../contexts/CartProvider";
// Css
import styles from "./CheckoutPage.module.css";

const CheckoutPage = () => {
  const [state, dispatch] = useCart();

  const clickHandler = (type, payload) => dispatch({ type, payload });

  if (!state.itemCounter) return <EmptyBasketCard />;
  return (
    <div className={styles.container}>
      <CheckoutSidebar state={state} clickHandler={clickHandler} />
      <div className={styles.products}>
        {state.selectedItems.map((p) => (
          <BasketCard key={p.id} data={p} clickHandler={clickHandler} />
        ))}
      </div>
    </div>
  );
};

export default CheckoutPage;
