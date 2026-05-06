import { useDispatch } from "react-redux";
import { FaUser, FaPhone } from "react-icons/fa6";
import { deleteContact } from "../../redux/contactsOps";
import styles from "./Contact.module.css";

export default function Contact({ data: { id, name, number } }) {
  const dispatch = useDispatch();

  return (
    <div className={styles.container}>
      <div className={styles.info}>
        <p className={styles.text}>
          <FaUser className={styles.icon} />
          {name}
        </p>
        <p className={styles.text}>
          <FaPhone className={styles.icon} />
          {number}
        </p>
      </div>
      <button className={styles.button} onClick={() => dispatch(deleteContact(id))}>
        Delete
      </button>
    </div>
  );
}
