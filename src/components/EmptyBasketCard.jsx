import { FcEmptyTrash } from "react-icons/fc";
import { GiBrokenHeartZone } from "react-icons/gi";
// Css
import styles from "./EmptyBasketCard.module.css"
import { Link } from "react-router-dom";
const EmptyBasketCard = () => {
  return (
    <div className={styles.empty}>
      <h3>Your basket is Empty!</h3>
      <GiBrokenHeartZone />
      <Link to="/products">Back to shop</Link>
    </div>
  );
};

export default EmptyBasketCard;
