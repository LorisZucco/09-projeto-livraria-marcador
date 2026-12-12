import styles from "./layout.module.css";

import { Outlet } from "react-router";

import Header from "../../organisms/Header";
import Footer from "../../organisms/Footer";

export default function Layout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.content}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
