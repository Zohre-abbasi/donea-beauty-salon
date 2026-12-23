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

function OtpModal({ phone, onBack }) {
  const [otp, setOtp] = useState("");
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

    if (otp.length !== 6) {
      setOtpError("لطفاً کد تأیید شش‌رقمی را وارد کنید.");
      return;
    }

    setOtpError("");

    // اتصال API و بررسی صحت کد در مرحله بعد انجام می‌شود.
  };

  const handleOtpChange = (event, index) => {
    const value = normalizeDigits(event.target.value).slice(0, 1);

    const newOtp = otp.split("");
    newOtp[index] = value;

    setOtp(newOtp.join(""));
    setOtpError("");

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (event, index) => {
    if (event.key === "Backspace") {
      if (otp[index]) {
        const newOtp = otp.split("");
        newOtp[index] = "";
        setOtp(newOtp.join(""));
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

    setOtp(pastedValue);
    setOtpError("");

    const nextIndex = Math.min(pastedValue.length, 5);
    otpRefs.current[nextIndex]?.focus();
  };

  const handleResendOtp = () => {
    if (remainingTime > 0) return;

    setOtp("");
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
              value={otp[index] || ""}
              onChange={(event) => handleOtpChange(event, index)}
              onKeyDown={(event) => handleOtpKeyDown(event, index)}
              onPaste={handleOtpPaste}
              aria-label={`رقم ${index + 1} کد تأیید`}
            />
          ))}
        </div>

        {otpError && <span className={styles.error}>{otpError}</span>}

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
            >
              ارسال مجدد کد
            </button>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={otp.length !== 6}
        >
          تأیید و ورود
          <FiArrowRight />
        </button>

        <button type="button" className={styles.backButton} onClick={onBack}>
          تغییر شماره موبایل
        </button>
      </form>
    </>
  );
}

export default OtpModal;
