import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartProvider";
// Icons
import { PiShoppingCartSimpleBold } from "react-icons/pi";

const Header = () => {
  const [state] = useCart();
  return (
    <header>
      <Link to="/products">My Store</Link>
      <Link to="/checkout">
        <div>
          <PiShoppingCartSimpleBold />
          {!!state.itemCounter && <span>{state.itemCounter}</span>}
        </div>
      </Link>
    </header>
  );
};

export default Header;
