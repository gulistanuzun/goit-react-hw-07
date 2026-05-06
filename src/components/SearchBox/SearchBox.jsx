import { useId } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";
import { selectNameFilter } from "../../redux/filtersSlice";
import styles from "./SearchBox.module.css";

export default function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector(selectNameFilter);
  const searchId = useId();

  return (
    <div className={styles.container}>
      <label htmlFor={searchId} className={styles.label}>
        Find contacts by name
      </label>
      <input
        type="text"
        id={searchId}
        value={filter}
        onChange={(e) => dispatch(changeFilter(e.target.value))}
        className={styles.input}
        placeholder="Type to search..."
      />
    </div>
  );
}
