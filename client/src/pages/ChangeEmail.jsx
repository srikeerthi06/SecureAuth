import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function ChangeEmail() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/security/change-email", { currentPassword, newEmail });
      alert(data.message);
      navigate("/security");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Change Email</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Current Password</label>
          <input type="password" className="form-control" value={currentPassword} onChange={(e)=>setCurrentPassword(e.target.value)} />
        </div>

        <div className="mb-3">
          <label>New Email</label>
          <input type="email" className="form-control" value={newEmail} onChange={(e)=>setNewEmail(e.target.value)} />
        </div>

        <button className="btn btn-primary">Change Email</button>
      </form>
    </div>
  );
}

export default ChangeEmail;