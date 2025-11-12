import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUserStore from "../store/useUserStore";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", referralCode: "" });
  const { register, error } = useUserStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await register(form.name, form.email, form.password, form.referralCode);
    navigate("/dashboard");
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <input type="text" placeholder="Name" className="border p-2 rounded" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="email" placeholder="Email" className="border p-2 rounded" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" className="border p-2 rounded" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input type="text" placeholder="Referral Code (optional)" className="border p-2 rounded" onChange={(e) => setForm({ ...form, referralCode: e.target.value })} />
        {error && <p className="text-red-500">{error}</p>}
        <button className="bg-green-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}
