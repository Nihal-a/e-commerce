// AuthModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { Toast } from "primereact/toast";
import "./AuthModal.css";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { classNames } from "primereact/utils";
import { useDispatch } from "react-redux";
import Cookies from "universal-cookie";
import ForgotPass from "./ForgotPass";
import { data, Link, useNavigate } from "react-router";
import { logout, login, set_user_name } from "../Redux/AuthReducer";

const AuthModal = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPass: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cookie = new Cookies();

  const toastTopRight = useRef(null);
  const toastTopCenter = useRef(null);
  const showMessage = (ref, message, severity) => {
    ref.current.show({
      severity: severity,
      summary: severity,
      detail: message,
      life: 1500,
    });
  };

  useEffect(() => {
    setErrors({});
    setSubmitted(false);
  }, [isSignup]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (submitted && errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const { name, email, password, confirmPass } = formData;

    if (isSignup && !name) {
      newErrors.name = "Name is required";
    } else if (isSignup && name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (isSignup && !confirmPass) {
      newErrors.confirmPass = "Please confirm your password";
    } else if (isSignup && password !== confirmPass) {
      newErrors.confirmPass = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validate())
      return showMessage(
        toastTopRight,
        "Please enter valid credentials.",
        "error"
      );
    setLoading(true);

    if (isSignup) {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ formData }),
        });

        if (res.status == 200) {
          showMessage(
            toastTopRight,
            "User registration successful!",
            "success"
          );
          setIsSignup(!isSignup);
          setFormData({
            name: "",
            email: "",
            password: "",
            confirmPass: "",
          });
          const data = await res.json();

          setSubmitted(false);
        } else if (res.status == 400) {
          showMessage(
            toastTopRight,
            "Signup failed. Given e-mail already registered",
            "warn"
          );
        } else {
          showMessage(toastTopRight, "Login Failed", "error");
        }
      } catch (err) {
        showMessage(toastTopRight, "Server error.", "error");
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const tok = await fetch("http://127.0.0.1:8000/api/token/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });

        if (tok.status == 200) {
          const tokdata = await tok.json();
          cookie.set("refresh", tokdata.refresh);
          cookie.set("access", tokdata.access);
          dispatch(login());
        } else {
          console.log("something went wrong at handling token");
        }
        const access = cookie.get("access");
        const res = await fetch("http://127.0.0.1:8000/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${access}`,
          },
        });
        if (res.status == 200) {
          const data = await res.json();
          dispatch(set_user_name(data.name));
          cookie.set("user_id", data.id, { path: "/" });
          // showMessage( toastTopRight, "Login successful!", "success");

          setFormData({
            name: "",
            email: "",
            password: "",
            confirmPass: "",
          });
          document.getElementById("closeModalBtn").click();
          navigate("/");
          dispatch(login());
          setSubmitted(false);
        } else if (res.status == 400) {
          showMessage(toastTopRight, "Login failed.", "warn");
        } else {
          showMessage(
            toastTopRight,
            "please re-check your email and password",
            "warn"
          );
        }
      } catch (err) {
        showMessage(toastTopRight, "Server error.", "success");
        console.log("Server error.");
      } finally {
        setLoading(false);
      }
    }
  };
  const toggleAuthMode = () => {
    setIsSignup(!isSignup);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPass: "",
    });
    setSubmitted(false);
  };

  return (
    <>
      <div
        className="modal fade"
        id="AuthModal"
        tabIndex="-1"
        aria-labelledby="AuthModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog auth-modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body p-0">
              <div className="row auth-modal-row g-0">
                <div className="col-md-5 d-none d-md-block auth-image-container p-0">
                  <img
                    src={
                      isSignup
                        ? "https://cdn.cosmos.so/97ebeab7-ff44-46db-bf7f-60a8974fb5f9?format=jpeg"
                        : "https://cdn.cosmos.so/f7feb564-b96f-4d79-bd02-35f7a5965dfd?format=jpeg"
                    }
                    alt={
                      isSignup ? "Sign up illustration" : "Login illustration"
                    }
                    className="auth-image"
                  />
                </div>

                <div className="col-12 col-md-7 auth-form-container p-5">
                  <button
                    id="closeModalBtn"
                    type="button"
                    className="btn-close float-end "
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>

                  <form className="auth-form" onSubmit={handleSubmit}>
                    <h4 className="auth-title">
                      <p></p>
                      {isSignup ? "Create Account" : "Welcome Back"}
                    </h4>
                    <p className="auth-subtitle">
                      {isSignup
                        ? "Sign up to get started with our services"
                        : "Log in to access your account"}
                    </p>

                    {isSignup && (
                      <div className="form-field">
                        <FloatLabel>
                          <InputText
                            id="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={classNames("form-control", {
                              "is-invalid": submitted && errors.name,
                            })}
                          />
                          <label htmlFor="name">Name</label>
                        </FloatLabel>
                        {submitted && errors.name && (
                          <small className="error-message">{errors.name}</small>
                        )}
                      </div>
                    )}

                    <div className="form-field">
                      <FloatLabel>
                        <InputText
                          id="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={classNames("form-control", {
                            "is-invalid": submitted && errors.email,
                          })}
                          type="email"
                        />
                        <label htmlFor="email">Email</label>
                      </FloatLabel>
                      {submitted && errors.email && (
                        <small className="error-message">{errors.email}</small>
                      )}
                    </div>

                    <div className="form-field">
                      <FloatLabel>
                        <Password
                          value={formData.password}
                          id="password"
                          onChange={(e) => {
                            const { value } = e.target;
                            setFormData((prev) => ({
                              ...prev,
                              password: value,
                            }));
                          }}
                          feedback={false}
                          toggleMask
                          className={classNames("password-wrapper")}
                          inputClassName="form-control"
                        />

                        <label htmlFor="password">Password</label>
                      </FloatLabel>
                      {errors.password && (
                        <small className="error-message">
                          {errors.password}
                        </small>
                      )}
                    </div>

                    {/* Confirm Password field (signup only) */}
                    {isSignup && (
                      <div className="form-field">
                        <FloatLabel>
                          <Password
                            id="confirmPass"
                            value={formData.confirmPass}
                            onChange={(e) => {
                              const { value } = e.target;
                              setFormData((prev) => ({
                                ...prev,
                                confirmPass: value,
                              }));
                            }}
                            feedback={false}
                            toggleMask
                            className={classNames("password-wrapper", {
                              "is-invalid": submitted && errors.confirmPassword,
                            })}
                            inputClassName="form-control"
                          />
                          <label htmlFor="confirmPassword">
                            Confirm Password
                          </label>
                        </FloatLabel>
                        {submitted && errors.confirmPass && (
                          <small className="error-message">
                            {errors.confirmPass}
                          </small>
                        )}
                      </div>
                    )}

                    {/* Forgot password link (login only) */}
                    {!isSignup && (
                      <div className="forgot-password-container">
                        <button
                          type="button"
                          className="forgot-password-link forgot-pass"
                          data-bs-toggle="modal"
                          data-bs-target="#ForgotModal"
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}

                    {/* Submit button */}
                    <div className="auth-button-container">
                      <Button
                        type="submit"
                        className="auth-button"
                        label={isSignup ? "Sign Up" : "Login"}
                        loading={loading}
                      />
                    </div>
                  </form>

                  {/* Toggle login/signup */}
                  <div className="auth-toggle">
                    {isSignup ? (
                      <p>
                        Already have an account?{" "}
                        <span className="toggle-link" onClick={toggleAuthMode}>
                          Login
                        </span>
                      </p>
                    ) : (
                      <p>
                        Don't have an account?{" "}
                        <span className="toggle-link" onClick={toggleAuthMode}>
                          Sign up now
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ForgotPass />
      <Toast ref={toastTopRight} position="top-center" />
      <Toast ref={toastTopCenter} position="top-right" />
    </>
  );
};

export default AuthModal;
