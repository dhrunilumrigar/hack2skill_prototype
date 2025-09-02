import React, { useState, useEffect } from "react";
import axios from "axios";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";

export default function PrototypeDashboard() {
  const [role, setRole] = useState("broker");
  const [networthData, setNetworthData] = useState(null);
  const [marginData, setMarginData] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [newComplaint, setNewComplaint] = useState("");

  // ------------------ Fetch APIs ------------------
  useEffect(() => {
    fetchNetworth();
    fetchMargin();
    fetchComplaints();
  }, []);

  const fetchNetworth = async () => {
    try {
      const res = await axios.get("http://localhost:8000/broker/networth");
      setNetworthData(res.data);
    } catch {
      setNetworthData(null);
    }
  };

  const fetchMargin = async () => {
    try {
      const res = await axios.get("http://localhost:8000/margin");
      setMarginData(res.data);
    } catch {
      setMarginData([]);
    }
  };

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:8000/complaints");
      setComplaints(res.data);
    } catch {
      setComplaints([]);
    }
  };

  const addComplaint = async () => {
    if (!newComplaint.trim()) return;
    await axios.post("http://localhost:8000/complaints", {
      text: newComplaint,
      status: "Filed",
    });
    setNewComplaint("");
    fetchComplaints();
  };

  // ------------------ Render Helpers ------------------
  const renderStatus = (status) => {
    switch (status?.toLowerCase()) {
      case "safe":
        return (
          <div className="flex items-center text-green-600">
            <CheckCircle className="mr-2" /> Safe
          </div>
        );
      case "warning":
        return (
          <div className="flex items-center text-yellow-600">
            <AlertTriangle className="mr-2" /> Warning
          </div>
        );
      case "breach":
        return (
          <div className="flex items-center text-red-600">
            <XCircle className="mr-2" /> Breach
          </div>
        );
      default:
        return <p>No data</p>;
    }
  };

  // ------------------ UI ------------------
  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-4">SEBI Hackathon Prototype</h1>

        {/* Role Selector */}
        <div className="mb-4">
          <label className="block text-sm mb-1">Select Role:</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border p-2 rounded w-48"
          >
            <option value="broker">Broker</option>
            <option value="investor">Investor</option>
            <option value="sebi">SEBI</option>
          </select>
        </div>

        {/* Tabs */}
        <div className="space-y-6">
          {/* Broker Health */}
          <div className="border rounded p-4">
            <h2 className="text-lg font-semibold mb-2">
              Broker Net Worth Status
            </h2>
            {networthData ? (
              <div>
                <p>
                  Net Worth: ₹{networthData.networth?.toLocaleString()}
                </p>
                <p>Status: {renderStatus(networthData.status)}</p>
              </div>
            ) : (
              <p>Loading...</p>
            )}
          </div>

          {/* Margin Monitor */}
          <div className="border rounded p-4">
            <h2 className="text-lg font-semibold mb-2">Margin Monitoring</h2>
            <table className="w-full border mt-2">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2 border">Client</th>
                  <th className="p-2 border">Position</th>
                  <th className="p-2 border">Required Margin</th>
                  <th className="p-2 border">Available Margin</th>
                  <th className="p-2 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {marginData.map((m, i) => (
                  <tr key={i}>
                    <td className="p-2 border">{m.client}</td>
                    <td className="p-2 border">{m.position}</td>
                    <td className="p-2 border">₹{m.required}</td>
                    <td className="p-2 border">₹{m.available}</td>
                    <td
                      className={`p-2 border ${
                        m.status === "Safe"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {m.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Complaints */}
          <div className="border rounded p-4">
            <h2 className="text-lg font-semibold mb-2">Investor Complaints</h2>
            {role === "investor" && (
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Enter your complaint"
                  value={newComplaint}
                  onChange={(e) => setNewComplaint(e.target.value)}
                  className="border p-2 rounded w-full mb-2"
                />
                <button
                  onClick={addComplaint}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Submit Complaint
                </button>
              </div>
            )}
            <ul className="space-y-2">
              {complaints.map((c, i) => (
                <li key={i} className="border p-2 rounded bg-gray-50">
                  <p>
                    <strong>Status:</strong> {c.status}
                  </p>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
