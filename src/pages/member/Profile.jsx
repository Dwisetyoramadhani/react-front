import { useEffect, useState } from "react";
import api from "../../utils/api";

export default function Profile() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    api.get("/profile").then((res) => {
      setProfile(res.data.data);
    });
  }, []);

  const updateProfile = async () => {
    await api.put("/profile", profile);
    alert("Profile updated");
  };

  return (
    <div className="max-w-xl bg-white p-6 shadow rounded">
      <h2 className="text-xl font-bold mb-4">Profil Saya</h2>

      <input
        value={profile.name || ""}
        className="w-full border p-2 mb-4"
        onChange={(e) =>
          setProfile({ ...profile, name: e.target.value })
        }
      />

      <input
        value={profile.email || ""}
        className="w-full border p-2 mb-4"
        onChange={(e) =>
          setProfile({ ...profile, email: e.target.value })
        }
      />

      <button
        onClick={updateProfile}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update
      </button>
    </div>
  );
}
