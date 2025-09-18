import React, { useRef } from "react";
import { InputText } from "primereact/inputtext";
import { FloatLabel } from "primereact/floatlabel";
import { useState } from "react";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import { Password } from "primereact/password";
import { Toast } from "primereact/toast";
import "./AuthModal.css";

const ForgotPass = () => {
  const [email, setemail] = useState();
  const [isGetotp, setisGetotp] = useState(false);
  const [isVerified, setisVerified] = useState(false);
  const [otp, setotp] = useState("");
  const [password, setpassword] = useState();
  const [confirmPass, setconfirmPass] = useState();
  const [submitted, setsubmitted] = useState();
  const [errors, setErrors] = useState({});

  const toastTopCenter = useRef(null);
  const toastTopRight = useRef(null);
  const showMessage = (ref, message, severity) => {
    ref.current.show({
      severity: severity,
      summary: severity,
      detail: message,
      life: 1500,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!confirmPass) {
      newErrors.confirmPass = "Please confirm your password";
    } else if (password !== confirmPass) {
      newErrors.confirmPass = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetPassOtp = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Email is required");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Email is invalid");
    } else {
      try {
        console.log("object");
        const res = await fetch(
          "http://127.0.0.1:8000/api/reset_password_otp",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: email }),
          }
        );
        console.log("otp send secc");
        const data = await res.json();
        if (res.status == 200) {
          showMessage(toastTopRight, "Otp Send Succesffully", "success");
          setisGetotp(true);
        } else if (res.status == 400) {
          showMessage(toastTopRight, data.msg, "warn");
        } else {
          showMessage(toastTopRight, "Otp sending not done", "warn");
        }
      } catch (err) {
        showMessage(
          toastTopRight,
          "Server Error: OTP request failed:",
          "error"
        );
        console.error("OTP request failed:", err);
      }
    }
  };

  const VerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/verify_otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ otp: otp, email: email }),
      });
      const data = await res.json();
      console.log(data);
      console.log(res);
      if (res.status == 200) {
        showMessage(toastTopRight, "Otp Verified Succesfully ", "success");
        setisVerified(true);
        setisGetotp(false);
      } else if (res.status == 400) {
        showMessage(toastTopRight, data.msg, "warn");
      } else {
        showMessage(toastTopRight, "Server Error at otp verifiying", "warn");
      }
    } catch (err) {
      showMessage(toastTopRight, "Server Error at otp verifiying", "error");
      console.log("Server Error");
    }
  };
  const reset_password = async (e) => {
    e.preventDefault();
    setsubmitted(true);

    if (!validate()) return alert("Please enter valid credentials.");

    if (confirm("Are you sure want to change password")) {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/reset_password", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password: password,
            email: email,
            confirmpass: confirmPass,
          }),
        });

        if (res.status == 200) {
          showMessage(
            toastTopRight,
            "Password changed Succesfully ",
            "success"
          );
          setisVerified(false);
          setisGetotp(false);
          setpassword("");
          setconfirmPass("");
          setotp("");
          setemail("");
        } else if (res.status == 400) {
          showMessage(toastTopRight, data.msg, "error");
        } else {
          showMessage(toastTopRight, "Server Error at  Password Reset", "warn");
        }
      } catch (err) {
        showMessage(toastTopRight, "Server Error at  Password Reset", "error");
        console.log("Server Error at password ");
      }
    }
  };

  return (
    <>
      <div
        className="modal fade"
        id="ForgotModal"
        tabIndex="-1"
        aria-labelledby="ForgotModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog auth-modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body p-0">
              <div className="row auth-modal-row g-0">
                <div className="col-md-5 d-none d-md-block auth-image-container p-0">
                  <img
                    src={
                      "https://cdn.cosmos.so/ae543cab-d47b-473b-8001-29222b36099e?format=jpeg"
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
                    onClick={() => {
                      setisVerified(false);
                      setisGetotp(false);
                      setpassword("");
                      setconfirmPass("");
                      setotp("");
                      setemail("");
                    }}
                  ></button>
                  <h4 className="auth-title">Reset Your Password</h4>
                  <p className="auth-subtitle">
                    Reset your password to get continue with our services
                  </p>

                  {isVerified ? (
                    <>
                      <div className="pt-4">
                        <div className="form-field">
                          <FloatLabel>
                            <Password
                              value={password}
                              id="password"
                              onChange={(e) => setpassword(e.target.value)}
                              toggleMask
                              feedback={false}
                              inputClassName="form-control"
                            />

                            <label htmlFor="password">Password</label>
                          </FloatLabel>
                          {submitted && errors.password && (
                            <small
                              className="password-message"
                              style={{ color: "red" }}
                            >
                              {errors.password}
                            </small>
                          )}
                        </div>
                        <div className="form-field pt-4">
                          <FloatLabel>
                            <Password
                              value={confirmPass}
                              id="password"
                              onChange={(e) => setconfirmPass(e.target.value)}
                              toggleMask
                              feedback={false}
                              className="password-wrapper"
                              inputClassName="form-control"
                            />

                            <label htmlFor="password">Confirm Password</label>
                          </FloatLabel>
                          {submitted && errors.confirmPass && (
                            <small
                              className="confirmPass-message"
                              style={{ color: "red" }}
                            >
                              {errors.confirmPass}
                            </small>
                          )}
                        </div>
                      </div>
                      <div className="otp-button-container pt-4">
                        <Button
                          type="button"
                          className="otp-button"
                          label="Change Password"
                          onClick={(e) => reset_password(e)}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="forgot-password-container">
                        <button
                          type="button"
                          className="forgot-password-link forgot-pass"
                          data-bs-toggle="modal"
                          data-bs-target="#AuthModal"
                        >
                          Back to login..?
                        </button>
                      </div>

                      <div className="form-field pt-2">
                        <FloatLabel>
                          <InputText
                            id="mail"
                            className="form-control"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                          />
                          <label htmlFor="main">
                            Enter your active mail to reset password....
                          </label>
                        </FloatLabel>
                      </div>
                      <div className="otp-button-container">
                        <Button
                          type="button"
                          className="otp-button"
                          label={isGetotp ? "Get New Otp" : "Get Otp"}
                          onClick={(e) => resetPassOtp(e)}
                        />
                      </div>
                      {isGetotp ? (
                        ""
                      ) : (
                        <div className="forgot-password-container pt-2">
                          <button
                            onClick={() => setisGetotp(true)}
                            type="button"
                            className="forgot-password-link forgot-pass"
                          >
                            <small>You have a otp already? click here</small>
                          </button>
                        </div>
                      )}
                    </>
                  )}

                  {isGetotp && !isVerified ? (
                    <>
                      <div className="form-field pt-4">
                        <FloatLabel>
                          <InputNumber
                            id="mail"
                            value={otp}
                            onChange={(e) => setotp(e.value)}
                            useGrouping={false}
                          />
                          <label htmlFor="otp">Enter your otp to verify</label>
                        </FloatLabel>
                      </div>
                      <div className="otp-button-container">
                        <Button
                          type="button"
                          className="otp-button"
                          label="Verify Otp"
                          onClick={VerifyOtp}
                        />
                      </div>
                    </>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Toast ref={toastTopRight} position="top-center" />
      <Toast ref={toastTopCenter} position="top-right" />
    </>
  );
};

export default ForgotPass;
