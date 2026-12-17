import styles from "./status-message.module.css";

export default function StatusMessage({ children, isError = false }) {
  return <p className={isError ? styles.error : styles.message}>{children}</p>;
}
