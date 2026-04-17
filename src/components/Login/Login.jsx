import React from 'react';
import react, {useState} from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";


export default function Login() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
//   const [loginSuccess, setLoginSuccess] = useState(false);

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      alert("Enter valid 10-digit mobile number");
      return;
    }

    const otpCode = Math.floor(1000 + Math.random() * 9000);
    console.log("OTP:", otpCode);

    setGeneratedOtp(otpCode.toString());
    setOtpSent(true);
  };

  const handleVerifyOtp = () => {
    if (otp === generatedOtp) {
      navigate("/dashboard");
    } else {
      alert("Invalid OTP ❌");
    }
  };

  return (
  <div className="container">
    <div className="loginBox">
      <h2>YKO</h2>

      <div className="inputbox">
        <input
          type="text"
          placeholder="Email or Phone Number or Employee ID"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
      </div>

      <br />

      {!otpSent ? (
        <button
          className="sendotp"
          onClick={handleSendOtp}
        >
          Send OTP
        </button>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ width: "250px", height: "30px" }}
          />

          <br /><br />

          <button onClick={handleVerifyOtp}>
            Verify OTP
          </button>
        </>
      )}

      <p className="terms">
        Click below link to download doctor app
      </p>

      <div className="apps">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
          width="150"
          alt="Google Play"
        />

        <img
          src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
          width="140"
          alt="App Store"
        />
      </div>

      <div className="right">
        <img
          src="vydehi_logo.png"
          className="logo"
          alt="Logo"
        />
      </div>
    </div>
  </div>
);


}
