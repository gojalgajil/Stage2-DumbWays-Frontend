import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Login() {
  const [username, setUsername] = useState("");

  function handleLogin() {
    if (!username) return alert("Masukkan username!");

    // Dummy username
    if (username !== "admin") {
      return alert("Username salah!");
    }

    // Simulasi login sukses
    localStorage.setItem("token", "fake-token");
    localStorage.setItem("user", username); // opsional kalau mau simpan user

    window.location.href = "/";
  }

  return (
    <div className="flex items-center justify-center h-[80vh]">
      <div className="p-6 border rounded-xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <input
          type="text"
          value={username}
          className="w-full px-3 py-2 border rounded mb-4"
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username (admin)"
        />

        <Button onClick={handleLogin} className="w-full">Login</Button>
      </div>
    </div>
  );
}

