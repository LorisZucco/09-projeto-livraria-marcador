import styles from "./layout.module.css";

import Header from "../../organisms/Header"
import Footer from "../../organisms/Footer"

export default function Layout({ children }) {
  return (
    <>
    <Header/>
    <main>
    {children}
    </main>
    <Footer/>
    </>
  )
}
