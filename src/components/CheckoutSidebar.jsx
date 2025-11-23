import { BsPatchCheck } from "react-icons/bs";
import { FaHashtag } from "react-icons/fa";
import { TbChecklist } from "react-icons/tb";

// Css
import styles from "./CheckoutSidebar.module.css";

const CheckoutSidebar = ({ state, clickHandler }) => {
  return (
    <div className={styles.sidebar}>
      <div>
        <TbChecklist />
        <p>Total: </p>
        <span>{state.total} $</span>
      </div>
      <div>
        <FaHashtag />
        <p>Quantity: </p>
        <span>{state.itemCounter}</span>
      </div>
      <div>
        <BsPatchCheck />
        <p>Status: </p>
        <span>{!state.checkout && "Pending..."}</span>
      </div>
      <div>
        <button onClick={() => clickHandler("CHECKOUT")}>Checkout</button>
      </div>
    </div>
  );
};

export default CheckoutSidebar;
