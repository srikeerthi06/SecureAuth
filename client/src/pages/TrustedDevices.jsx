import { useEffect, useState } from "react";
import api from "../services/api";

function TrustedDevices() {
  const [devices, setDevices] = useState([]);

  const fetchDevices = async () => {
    try {
      const { data } = await api.get("/security/trusted-devices");
      setDevices(data.devices || []);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const removeDevice = async () => {
    try {
      await api.delete("/security/trusted-devices");
      alert("Trusted device removed");
      fetchDevices();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  useEffect(()=>{ fetchDevices(); }, []);

  return (
    <div className="container mt-5">
      <h2>Trusted Devices</h2>

      {devices.length === 0 ? (
        <p className="text-gray-400">No trusted devices registered.</p>
      ) : (
        <div>
          {devices.map((d, i) => (
            <div key={i} className="card p-3 mb-3">
              <p><strong>Fingerprint:</strong> {d.fingerprint}</p>
              <p><strong>Browser:</strong> {d.browser}</p>
              <p><strong>Platform:</strong> {d.platform}</p>
              <p><strong>IP:</strong> {d.ip}</p>
            </div>
          ))}

          <button className="btn btn-danger" onClick={removeDevice}>Remove Trusted Device</button>
        </div>
      )}
    </div>
  );
}

export default TrustedDevices;