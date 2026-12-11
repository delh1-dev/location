import type { SubmitEvent } from "react";
import styles from "../styles/LoginPage.module.css";

const LoginPage = () => {
  const hSubmit = (evt: SubmitEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.target);
    const data = Object.fromEntries(formData);
  };
  return (
    <div className={styles.card}>
      <h1>Login</h1>
      <form className={styles.login} onSubmit={hSubmit}>
        <label>
          email
          <input type="email" name="email" />
        </label>
        <label>
          Password
          <input type="Password" name="Password" />
        </label>
        <button className={styles.button} type="submit">
          Connexion
        </button>
      </form>
    </div>
  );
};
export default LoginPage;
