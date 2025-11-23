import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

// Cpmponents
import Card from "../components/Card";
import Loader from "../components/Loader";
import SearchBox from "../components/SearchBox";
import SideBar from "../components/SideBar";

// Css
import styles from "./ProductsPage.module.css";

// Helpers
import {
  categoryProducts,
  searchProducts,
  stayReloadQuery,
} from "../helpers/helper";

// Context
import { useProducts } from "../contexts/ProductsProvider";

const ProductsPage = () => {
  const products = useProducts();

  const [displayed, setDisplayed] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setDisplayed(products);
    setQuery(stayReloadQuery(searchParams));
  }, [products]);

  useEffect(() => {
    setSearchParams(query);
    setSearch(query.search || "");
    let filterProducts = searchProducts(products, query.search);
    filterProducts = categoryProducts(filterProducts, query.category);
    setDisplayed(filterProducts);
  }, [query]);

  return (
    <div className={styles.container}>
      <div>
        <SearchBox search={search} setSearch={setSearch} setQuery={setQuery} />
      </div>
      <div className={styles.main}>
        <div className={styles.products}>
          {!displayed.length && <Loader />}
          {displayed.map((p) => (
            <Card key={p.id} data={p} />
          ))}
        </div>

        <SideBar query={query} setQuery={setQuery} />
      </div>
    </div>
  );
};

export default ProductsPage;
