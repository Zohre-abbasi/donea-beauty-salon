"use client";

import { useState } from "react";
import { FiUser, FiX } from "react-icons/fi";
import PhoneModal from "./PhoneModal";
import OtpModal from "./OtpModal";
import styles from "./LoginButton.module.css";

function LoginButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");

  const closeModal = () => {
    setIsOpen(false);
    setStep("phone");
    setPhone("");
  };

  const handlePhoneSubmit = (data) => {
    setPhone(data.phone);
    setStep("otp");
  };

  const handleBackToPhone = () => {
    setStep("phone");
  };

  return (
    <>
      <button
        type="button"
        className={styles.loginButton}
        onClick={() => setIsOpen(true)}
      >
        <FiUser className={styles.loginIcon} />
        <span>ورود</span>
      </button>

      {isOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHero}>
              <span className={styles.modalBrand}>DONÉA</span>
              <span className={styles.brandTagline}>BEAUTY · CARE · YOU</span>
            </div>

            <button
              type="button"
              className={styles.closeButton}
              onClick={closeModal}
              aria-label="بستن پنجره"
            >
              <FiX />
            </button>

            <div className={styles.modalContent}>
              {step === "phone" ? (
                <PhoneModal onSubmit={handlePhoneSubmit} initialPhone={phone} />
              ) : (
                <OtpModal phone={phone} onBack={handleBackToPhone} />
              )}

              <p className={styles.terms}>
                با ورود به DONÉA، قوانین و مقررات استفاده از خدمات را می‌پذیرید.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LoginButton;
