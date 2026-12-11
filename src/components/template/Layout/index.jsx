import styles from "./layout.module.css";

import Header from "../../organisms/Header";
import Footer from "../../organisms/Footer";

export default function Layout({ children }) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.content}>{children}</main>
      <Footer />
    </div>
  );
}
