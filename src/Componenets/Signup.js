import "../Componenets/Signup.css";
import emailpic from "../Componenets/assets/email.png";
import passwordpic from "../Componenets/assets/password.webp";
import confirmpasswordpic from "../Componenets/assets/confirmpassword.webp";
import personpic from "../Componenets/assets/person.webp";
import React, { useState } from "react";
import { emailcheck } from "../service";

export const Signup = () => {
  const [action, setAction] = useState("Sign-Up");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState("");
  const [emailvalidalert, setEmailvalidalert] = useState("");
  const [EmailExistError, setEmailExistError] = useState("");

  const loginValidation = () => {
    if (action === "Login") {
      alert("Login");
    }
  };

  const signupValidation = async () => {
    if (action === "Sign-Up") {
      console.log(email, password, username);
      if (!email.includes("@") || !email.includes(".")) {
        setEmailvalidalert("Invalid Email");
      } else {
          setEmailvalidalert("");
           try {
               const emailavailability = await emailcheck(email);
               if (emailavailability.length > 0) {
                   setEmailExistError("Email Already Exists, Try another one")
               }
            console.log("Email Availability:", emailavailability);
        } catch (error) {
            console.error('Error in emailcheck function:', error);
        }
      }
    }
  };

  const confirmPasswordValidation = (e) => {
    const getpassword = e.target.value;

    if (password !== getpassword) {
      setAlert("password mismatch");
    } else if (password === getpassword) {
      setAlert("password match");
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h3>
          {" "}
          {action}
          Form{" "}
        </h3>{" "}
        <div className="inputfields">
          {" "}
          {action === "Sign-Up" ? (
            <div className="input">
              <img src={personpic} alt="" />
              <input
                type="text"
                placeholder="Enter your Name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />{" "}
            </div>
          ) : (
            <div> </div>
                  )}
                  {EmailExistError !== "" ?
                      <span>{EmailExistError}</span> :
                       <span></span>}
          <div className="input">
            <img src={emailpic} alt="" />
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />{" "}
            <span className="emailvalidalert">
              {" "}
              {emailvalidalert !== "" ? emailvalidalert : null}{" "}
            </span>{" "}
          </div>{" "}
          <div className="input">
            <img src={passwordpic} alt="" />{" "}
            <input
              type="password"
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />{" "}
          </div>
          {action === "Sign-Up" ? (
            <div className="input">
              <img src={confirmpasswordpic} alt="" />
              <input
                type="password"
                placeholder="Confirm Password"
                onChange={confirmPasswordValidation}
              />{" "}
              <div
                className={alert === "password mismatch" ? "mismatch" : "match"}
              >
                {" "}
                {alert}{" "}
              </div>{" "}
            </div>
          ) : (
            <div></div>
          )}
          {action === "Sign-Up" ? (
            <div className="submit-container">
              <button
                className={action === "Sign-Up" ? "button-focus" : "submit"}
                onClick={(e) => signupValidation(username, email, password)}
              >
                {" "}
                Sign Up{" "}
              </button>{" "}
            </div>
          ) : (
            <div> </div>
          )}
          {action === "Login" ? (
            <div className="submit-container">
              <button
                className={action === "Login" ? "button-focus" : "submit"}
                onClick={(e) => loginValidation(e)}
              >
                {" "}
                Login{" "}
              </button>{" "}
            </div>
          ) : (
            <div> </div>
          )}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
