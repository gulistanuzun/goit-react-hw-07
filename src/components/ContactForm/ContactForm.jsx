import { useId } from "react";
import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { addContact } from "../../redux/contactsOps";
import styles from "./ContactForm.module.css";

const FeedbackSchema = Yup.object().shape({
  name: Yup.string().min(3, "Too Short!").max(50, "Too Long!").required("Required"),
  number: Yup.string().min(3, "Too Short!").max(50, "Too Long!").required("Required"),
});

const initialValues = { name: "", number: "" };

export default function ContactForm() {
  const dispatch = useDispatch();
  const nameFieldId = useId();
  const numberFieldId = useId();

  const handleSubmit = (values, actions) => {
    dispatch(addContact(values));
    actions.resetForm();
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit} validationSchema={FeedbackSchema}>
      <Form className={styles.form}>
        <div className={styles.group}>
          <label htmlFor={nameFieldId}>Name</label>
          <Field className={styles.input} type="text" name="name" id={nameFieldId} />
          <ErrorMessage name="name" component="span" className={styles.error} />
        </div>
        <div className={styles.group}>
          <label htmlFor={numberFieldId}>Number</label>
          <Field className={styles.input} type="text" name="number" id={numberFieldId} />
          <ErrorMessage name="number" component="span" className={styles.error} />
        </div>
        <button className={styles.submitBtn} type="submit">Add contact</button>
      </Form>
    </Formik>
  );
}
