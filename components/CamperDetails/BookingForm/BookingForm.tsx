"use client";

import { useState, type FormEvent } from "react";
import useBooking from "@/lib/hooks/useBooking";
import styles from "./BookingForm.module.css";

interface BookingFormProps {
  camperId: string;
}

export default function BookingForm({ camperId }: BookingFormProps) {
  const { mutate, isPending, isSuccess, isError, error } = useBooking();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [touched, setTouched] = useState({
    name: false,
    email: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const nameError =
    name.trim().length < 2 ||
    !/^[a-zA-Zа-яА-ЯіІїЇєЄґҐ\s'-]+$/.test(name.trim())
      ? "Please enter your name."
      : "";

  const emailError =
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? "Please enter your email."
      : "";

  const showNameError = Boolean(
    nameError && (submitted || (touched.name && name.trim() !== ""))
  );

  const showEmailError = Boolean(
    emailError && (submitted || (touched.email && email.trim() !== ""))
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (nameError || emailError) {
      return;
    }

    mutate(
      {
        camperId,
        bookingData: {
          name: name.trim(),
          email: email.trim(),
        },
      },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
          setTouched({ name: false, email: false });
          setSubmitted(false);
        },
      }
    );
  };

  return (
    <section className={styles.booking}>
      <div className={styles.heading}>
        <h2>Book your campervan now</h2>
        <p>Stay connected! We are always ready to help you.</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        <div className={styles.field}>
          <div
            className={`${styles.inputWrapper} ${
              showNameError ? styles.invalid : ""
            }`}
          >
            <input
              id="booking-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setSubmitted(false);
              }}
              onBlur={() =>
                setTouched((prev) => ({ ...prev, name: true }))
              }
              placeholder=" "
              autoComplete="name"
              aria-invalid={showNameError}
              aria-describedby={showNameError ? "name-error" : undefined}
            />

            <label htmlFor="booking-name">Name*</label>

            {showNameError && (
              <span className={styles.errorIcon}>!</span>
            )}
          </div>

          {showNameError && (
            <p className={styles.errorMessage} id="name-error">
              {nameError}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <div
            className={`${styles.inputWrapper} ${
              showEmailError ? styles.invalid : ""
            }`}
          >
            <input
              id="booking-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSubmitted(false);
              }}
              onBlur={() =>
                setTouched((prev) => ({ ...prev, email: true }))
              }
              placeholder=" "
              autoComplete="email"
              aria-invalid={showEmailError}
              aria-describedby={showEmailError ? "email-error" : undefined}
            />

            <label htmlFor="booking-email">Email*</label>

            {showEmailError && (
              <span className={styles.errorIcon}>!</span>
            )}
          </div>

          {showEmailError && (
            <p className={styles.errorMessage} id="email-error">
              {emailError}
            </p>
          )}
        </div>

        <button type="submit" disabled={isPending}>
          {isPending ? "Sending..." : "Send"}
        </button>
      </form>

      {isSuccess && (
        <p className={styles.successMessage}>
          Booking request sent successfully!
        </p>
      )}

      {isError && (
        <p className={styles.errorMessage}>
          Failed to send booking: {error.message}
        </p>
      )}
    </section>
  );
}