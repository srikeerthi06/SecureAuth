import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { useState } from "react";
import axios from "axios";
import {
  getSecurityAuthenticationOptions,
  verifySecurityAuthentication,
} from "../services/passkeyService";

import { startAuthentication } from "@simplewebauthn/browser";
function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [risk, setRisk] = useState(null);
const [actionLogId, setActionLogId] = useState("");
const [nextStep, setNextStep] = useState([]);
  const handleSubmit = async (e) => {
  e.preventDefault();
console.log("Continue button clicked");
  try {
    const token = localStorage.getItem("token");
    // Generate Fingerprint
const fp = await FingerprintJS.load();
const result = await fp.get();

const fingerprint = result.visitorId;

// Browser Information
const browser = navigator.userAgent;

// Platform
const platform = navigator.platform;

// Timezone
const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

// Temporary Location
const location = "Unknown";
    const res = await axios.post(
      "http://localhost:5000/api/security/change-password/initiate",
      {currentPassword,

newPassword,

fingerprint,

browser,

platform,

timezone,

location},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Backend Response:", res.data);
    setRisk(res.data.risk);

setActionLogId(res.data.actionLogId);

setNextStep(res.data.nextStep);
    alert("Risk Analysis Completed! Check the browser console.");

  } catch (err) {
    console.log(err.response?.data || err.message);
    alert("Something went wrong. Check the console.");
  }
};
const verifyPasskey = async () => {
  try {

    // 1. Ask backend for passkey challenge
    const { data } = await getSecurityAuthenticationOptions();

    // 2. Open Windows Hello
    const authResp = await startAuthentication(data.options);

    // 3. Verify passkey
    const verify = await verifySecurityAuthentication({
      response: authResp,
    });

    if (!verify.data.verified) {
      alert("Passkey verification failed");
      return;
    }

    // 4. Mark ActionLog as VERIFIED
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/security/complete",
      {
        actionLogId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // 5. Change password
    const change = await axios.post(
      "http://localhost:5000/api/security/change-password",
      {
        currentPassword,
        newPassword,
        actionLogId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(change.data.message);

  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || err.message);
  }
};
  return (
    <div className="container mt-5">
      <h2>Change Password</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Current Password</label>

          <input
            type="password"
            className="form-control"
            value={currentPassword}
            onChange={(e)=>setCurrentPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>New Password</label>

          <input
            type="password"
            className="form-control"
            value={newPassword}
            onChange={(e)=>setNewPassword(e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary"
        >
          Continue
        </button>

      </form>
      {risk && (

<div className="alert alert-info mt-3">

<h5>Risk Analysis</h5>

<p>Risk Level : {risk.level}</p>

<p>Risk Score : {risk.score}</p>

<p>Verification : {nextStep.join(", ")}</p>

</div>

)}
{
nextStep.includes("PASSKEY") && (

<button

className="btn btn-success"

onClick={verifyPasskey}

>

Verify Passkey

</button>

)
}
    </div>
  );
}

export default ChangePassword;