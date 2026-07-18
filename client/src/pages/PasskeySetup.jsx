import { startRegistration } from "@simplewebauthn/browser";
import { useLocation, useNavigate } from "react-router-dom";
import { getRegistrationOptions,verifyRegistration, } from "../services/passkeyService";

function PasskeySetup() {
  const location = useLocation();
const navigate = useNavigate();

const email = location.state?.email;
  const handleRegisterPasskey = async () => {

    try {

     if (!email) {
  alert("No registered email found. Please register again.");
  navigate("/register");
  return;
}

      const { data: options } =
        await getRegistrationOptions(email);

      const attResp =
        await startRegistration({ optionsJSON: options });
      const verifyResp = await verifyRegistration({
        email,
        response: attResp,
      });

      console.log(attResp);

      if (!verifyResp.data.token) {
        alert("No token received after passkey registration");
        return;
      }

      localStorage.setItem("token", verifyResp.data.token);

      alert("Passkey registered successfully!");

navigate("/recovery-setup", {
  state: {
    email,
  },
});

    } catch (err) {

      console.error(err);

      alert(err.message);

    }

  };

  return (

    <div className="min-h-screen bg-slate-950 text-white flex justify-center items-center">

      <button
        onClick={handleRegisterPasskey}
        className="bg-blue-600 px-8 py-4 rounded-xl"
      >
        Register Passkey
      </button>

    </div>

  );

}

export default PasskeySetup;