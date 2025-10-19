import React, { useState } from "react";
import { Formik } from "formik";
import type { FormikHelpers } from "formik";
import * as Yup from "yup";
import Input from "./Input";
import type { FormValues } from "../types/form.types";

const Form: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: FormValues = {
    name: "",
    email: "",
    password: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(3, "Минимум 3 символа")
      .max(15, "Максимум 15 символов")
      .required("Введите имя"),
    email: Yup.string()
      .email("Некорректный email")
      .min(6, "Минимум 6 символов")
      .max(30, "Максимум 30 символов")
      .required("Введите email"),
    password: Yup.string()
      .min(6, "Минимум 6 символов")
      .max(20, "Максимум 20 символов")
      .required("Введите пароль"),
  });

  const handleSubmit = async (
    values: FormValues,
    { resetForm }: FormikHelpers<FormValues>
  ) => {
    setIsSubmitting(true);
    console.log("Отправка данных...", values);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Данные успешно отправлены:", values);
    resetForm();
    setIsSubmitting(false);
  };

  return (
    <div className="form">
      <h2>Форма регистрации</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          handleChange,
          handleBlur,
          handleSubmit,
          errors,
          touched,
          isValid,
        }) => (
          <form onSubmit={handleSubmit}>
            <Input
              label="Имя"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.name}
              touched={touched.name}
              rangeText="от 3 до 15 символов"
            />

            <Input
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
              rangeText="от 6 до 30 символов"
            />

            <Input
              label="Пароль"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              touched={touched.password}
              rangeText="от 6 до 20 символов"
            />

            <button type="submit" disabled={!isValid || isSubmitting}>
              {isSubmitting ? "Отправка..." : "Отправить"}
            </button>
          </form>
        )}
      </Formik>
    </div>
  );
};

export default Form;
