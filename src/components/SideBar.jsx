// Icons
import { FaListUl } from "react-icons/fa";
// Helpers
import { createQueryObj } from "../helpers/helper";
// Css
import styles from "./SideBar.module.css";
// Constants
import { category } from "../constants/list";

const SideBar = ({ query, setQuery }) => {
  const categiriesHandler = (e) => {
    const { tagName } = e.target;
    const category = e.target.innerText.toLowerCase();

    if (tagName !== "LI") return;
    setQuery((query) => createQueryObj(query, { category }));
  };
  return (
    <div className={styles.sidebar}>
      <div>
        <FaListUl />
        <p>Categories</p>
      </div>
      <ul onClick={categiriesHandler}>
        {category.map((i) => (
          <li
            key={i.id}
            className={
              i.type.toLowerCase() === query.category ? styles.selected : null
            }
          >
            {i.type}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SideBar;
