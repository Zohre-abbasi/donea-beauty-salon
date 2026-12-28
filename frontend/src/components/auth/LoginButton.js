"use client";

import { useState } from "react";
import { FiUser, FiX, FiChevronDown, FiLogOut } from "react-icons/fi";

import PhoneModal from "./PhoneModal";
import OtpModal from "./OtpModal";
import { useSendOtp } from "@/hooks/useSendOtp";
import { useVerifyOtp } from "@/hooks/useVerifyOtp";
import { useAuth } from "@/context/AuthContext";
import { logout as logoutRequest } from "@/services/authService";
import styles from "./LoginButton.module.css";

function LoginButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [testCode, setTestCode] = useState("");

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogoutConfirm, setIsLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const {
    login,
    logout: clearAuth,
    user,
    isAuthenticated,
    isLoading,
  } = useAuth();

  const {
    mutateAsync: sendOtpMutation,
    isPending,
    error,
    reset,
  } = useSendOtp();

  const {
    mutateAsync: verifyOtpMutation,
    isPending: isVerifying,
    error: verifyError,
    reset: resetVerify,
  } = useVerifyOtp();

  const closeModal = () => {
    setIsOpen(false);
    setStep("phone");
    setPhone("");
    setTestCode("");
    reset();
    resetVerify();
  };

  const handlePhoneSubmit = async (data) => {
    reset();

    try {
      const response = await sendOtpMutation(data.phone);

      setTestCode(response.testCode || "");
      setPhone(data.phone);
      setStep("otp");
    } catch {
      // Sending errors are displayed in the UI.
    }
  };

  const handleResendOtp = async () => {
    reset();
    resetVerify();

    try {
      const response = await sendOtpMutation(phone);

      setTestCode(response.testCode || "");

      return true;
    } catch (error) {
      return false;
    }
  };

  const handleOtpSubmit = async (code) => {
    resetVerify();

    try {
      const response = await verifyOtpMutation({
        phone,
        code,
      });

      login(response.user, response.accessToken);
      closeModal();
    } catch {
      // Verification errors are displayed in the UI.
    }
  };

  const handleBackToPhone = () => {
    setStep("phone");
    setTestCode("");
    reset();
    resetVerify();
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logoutRequest();

      clearAuth();
      setIsMenuOpen(false);
      setIsLogoutConfirm(false);
    } catch (error) {
      setLogoutError(
        error.response?.data?.message ||
          "خروج از حساب با مشکل مواجه شد. دوباره تلاش کنید.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {testCode && process.env.NODE_ENV === "development" && (
        <div className={styles.testCodeBanner}>
          کد تأیید آزمایشی: <strong>{testCode}</strong>
        </div>
      )}

      {isLoading ? (
        <div
          className={styles.loginButton}
          role="status"
          aria-label="در حال بررسی وضعیت ورود"
        >
          <span className={styles.loadingSpinner}></span>
        </div>
      ) : isAuthenticated ? (
        <div className={styles.accountWrapper}>
          <button
            type="button"
            className={`${styles.loginButton} ${styles.accountButton}`}
            onClick={() => {
              setIsMenuOpen((prev) => !prev);
              setIsLogoutConfirm(false);
              setLogoutError("");
            }}
            aria-expanded={isMenuOpen}
            aria-label="منوی حساب کاربری"
          >
            <FiUser className={styles.loginIcon} />

            <span className={styles.userPhone} dir="ltr">
              {user.phone.replace(/^(\d{4})\d{4}(\d{3})$/, "$1****$2")}
            </span>

            <FiChevronDown
              className={`${styles.accountChevron} ${
                isMenuOpen ? styles.accountChevronOpen : ""
              }`}
            />
          </button>

          {isMenuOpen && (
            <div className={styles.accountMenu}>
              <button
                type="button"
                className={styles.logoutMenuButton}
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsLogoutConfirm(true);
                  setLogoutError("");
                }}
              >
                <FiLogOut />
                <span>خروج از حساب</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          className={styles.loginButton}
          onClick={() => setIsOpen(true)}
        >
          <FiUser className={styles.loginIcon} />
          <span>ورود</span>
        </button>
      )}
      {isLogoutConfirm && (
        <div
          className={styles.logoutOverlay}
          onClick={() => {
            if (!isLoggingOut) {
              setIsLogoutConfirm(false);
              setLogoutError("");
            }
          }}
        >
          <div
            className={styles.logoutModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="logoutTitle"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.logoutCloseButton}
              onClick={() => {
                setIsLogoutConfirm(false);
                setLogoutError("");
              }}
              disabled={isLoggingOut}
              aria-label="بستن پنجره"
            >
              <FiX />
            </button>
            <div className={styles.logoutBrand}>
              <span className={styles.logoutBrandName}>DONÉA</span>
              <span className={styles.logoutBrandLine}></span>
              <span className={styles.logoutBrandTagline}>
                BEAUTY, YOUR WAY
              </span>
            </div>
            <div className={styles.logoutIconWrapper}>
              <FiLogOut />
            </div>

            <h2 id="logoutTitle">خروج از حساب کاربری</h2>

            <p className={styles.logoutDescription}>
              آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟
            </p>

            {logoutError && (
              <p className={styles.logoutError} role="alert">
                {logoutError}
              </p>
            )}

            <div className={styles.logoutModalActions}>
              <button
                type="button"
                className={styles.cancelLogoutButton}
                onClick={() => {
                  setIsLogoutConfirm(false);
                  setLogoutError("");
                }}
                disabled={isLoggingOut}
              >
                انصراف
              </button>

              <button
                type="button"
                className={styles.confirmLogoutButton}
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? "در حال خروج..." : "بله، خارج شو"}
              </button>
            </div>
          </div>
        </div>
      )}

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
                <PhoneModal
                  onSubmit={handlePhoneSubmit}
                  phone={phone}
                  isPending={isPending}
                  error={error}
                />
              ) : (
                <OtpModal
                  phone={phone}
                  onBack={handleBackToPhone}
                  onSubmit={handleOtpSubmit}
                  isPending={isVerifying}
                  error={verifyError}
                  onResend={handleResendOtp}
                  isResending={isPending}
                  resendError={error}
                />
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
