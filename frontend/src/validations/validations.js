import * as yup from "yup";

export const phoneSchema = yup.object({
  phone: yup
    .string()
    .required("وارد کردن شماره موبایل الزامی است.")
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست."),
});
