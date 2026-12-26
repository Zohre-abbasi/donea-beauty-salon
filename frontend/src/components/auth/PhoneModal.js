"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiArrowRight } from "react-icons/fi";
import { phoneSchema } from "@/validations/validations";
import styles from "./LoginButton.module.css";

const normalizeDigits = (value) => {
  return value
    .replace(/[۰-۹٠-٩]/g, (digit) => {
      const code = digit.charCodeAt(0);

      if (code >= 1776) {
        return String(code - 1776);
      }

      return String(code - 1632);
    })
    .replace(/\D/g, "");
};

const normalizePhone = (value) => {
  return normalizeDigits(value).slice(0, 11);
};

function PhoneModal({ onSubmit, phone, isPending, error }) {
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(phoneSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: {
      //   phone: "",
      phone,
    },
  });

  const handlePhoneChange = (event) => {
    const value = normalizePhone(event.target.value);

    setValue("phone", value, {
      shouldDirty: true,
      shouldValidate: false,
    });

    clearErrors("phone");
  };

  const handleFormSubmit = (data) => {
    onSubmit(data);
    // reset({ phone: "" });
  };

  const phoneRegister = register("phone");

  return (
    <>
      <div className={styles.modalHeader}>
        <h2>ورود به حساب کاربری</h2>

        <p>برای ورود یا ساخت حساب کاربری، شماره موبایل خود را وارد کنید.</p>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit(handleFormSubmit)}
        noValidate
      >
        <label htmlFor="phone">شماره موبایل:</label>

        <div className={styles.phoneInputWrapper}>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            placeholder="09123456789"
            maxLength={11}
            {...phoneRegister}
            onChange={handlePhoneChange}
          />
        </div>

        {errors.phone && (
          <span className={styles.error}>{errors.phone.message}</span>
        )}
        {error && (
          <span className={styles.error}>
            {error.response?.data?.message ||
              "ارسال کد تأیید با مشکل مواجه شد. دوباره تلاش کنید."}
          </span>
        )}

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isPending}
        >
          {isPending ? "در حال ارسال..." : "دریافت کد تأیید"}
          {!isPending && <FiArrowRight />}
        </button>
      </form>
    </>
  );
}

export default PhoneModal;
