// Components
import Header from "../components/Header";
import Footer from "../components/Footer";
// Css
import styles from "./Layout.module.css";

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
};

export default Layout;
