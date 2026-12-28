"use client";

import { useState, useRef, useEffect } from "react";
import { FiArrowRight } from "react-icons/fi";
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

function OtpModal({
  phone,
  onBack,
  onSubmit,
  isPending,
  error,
  onResend,
  isResending,
  resendError,
}) {
  const [code, setCode] = useState("");
  const [remainingTime, setRemainingTime] = useState(120);
  const [otpError, setOtpError] = useState("");

  const otpRefs = useRef([]);

  useEffect(() => {
    if (remainingTime === 0) return;

    const timer = setInterval(() => {
      setRemainingTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingTime]);

  const handleOtpSubmit = (event) => {
    event.preventDefault();

    if (code.length !== 6) {
      setOtpError("لطفاً کد تأیید شش‌رقمی را وارد کنید.");
      return;
    }

    setOtpError("");
    onSubmit(code);
  };

  const handleOtpChange = (event, index) => {
    const value = normalizeDigits(event.target.value).slice(0, 1);

    const newCode = code.split("");
    newCode[index] = value;

    setCode(newCode.join(""));
    setOtpError("");

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (event, index) => {
    if (event.key === "Backspace") {
      if (code[index]) {
        const newCode = code.split("");
        newCode[index] = "";
        setCode(newCode.join(""));
      } else if (index > 0) {
        otpRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();

    const pastedValue = normalizeDigits(
      event.clipboardData.getData("text"),
    ).slice(0, 6);

    setCode(pastedValue);
    setOtpError("");

    const nextIndex = Math.min(pastedValue.length, 5);
    otpRefs.current[nextIndex]?.focus();
  };

  const handleResendOtp = async () => {
    if (remainingTime > 0 || isResending) return;

    const isSent = await onResend();

    if (!isSent) return;

    setCode("");
    setOtpError("");
    setRemainingTime(120);

    otpRefs.current[0]?.focus();
  };

  return (
    <>
      <div className={styles.modalHeader}>
        <h2>تأیید شماره موبایل</h2>

        <p>{`کد تأیید برای شماره ${phone} ارسال شده است.`}</p>
      </div>

      <form className={styles.form} onSubmit={handleOtpSubmit} noValidate>
        <label htmlFor="otp-0">کد تأیید:</label>

        <div className={styles.otpInputs} dir="ltr">
          {Array.from({ length: 6 }).map((_, index) => (
            <input
              key={index}
              id={index === 0 ? "otp-0" : undefined}
              ref={(element) => {
                otpRefs.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={code[index] || ""}
              onChange={(event) => handleOtpChange(event, index)}
              onKeyDown={(event) => handleOtpKeyDown(event, index)}
              onPaste={handleOtpPaste}
              aria-label={`رقم ${index + 1} کد تأیید`}
            />
          ))}
        </div>

        {otpError && <span className={styles.error}>{otpError}</span>}
        {error && (
          <span className={styles.error}>
            {error.response?.data?.message ||
              "اعتبارسنجی کد با مشکل مواجه شد. لطفاً دوباره تلاش کنید."}
          </span>
        )}

        {resendError && (
          <span className={styles.error}>
            {resendError.response?.data?.message ||
              "ارسال مجدد کد با مشکل مواجه شد. لطفاً دوباره تلاش کنید."}
          </span>
        )}

        <div className={styles.resendSection}>
          {remainingTime > 0 ? (
            <p>
              تا ارسال مجدد کد{" "}
              <span>
                {`${String(Math.floor(remainingTime / 60)).padStart(2, "0")}:${String(
                  remainingTime % 60,
                ).padStart(2, "0")}`}
              </span>
            </p>
          ) : (
            <button
              type="button"
              className={styles.resendButton}
              onClick={handleResendOtp}
              disabled={isResending}
            >
              {isResending ? "در حال ارسال..." : "ارسال مجدد کد"}
            </button>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={code.length !== 6 || isPending || isResending}
        >
          {isResending
            ? "در حال ارسال کد..."
            : isPending
              ? "در حال بررسی..."
              : "تأیید و ورود"}
          {!isPending && !isResending && <FiArrowRight />}
        </button>

        <button type="button" className={styles.backButton} onClick={onBack}>
          تغییر شماره موبایل
        </button>
      </form>
    </>
  );
}

export default OtpModal;
