import { useEffect } from "react";
import useUserStore from "../store/useUserStore";


export default function Dashboard() {
  const { user, credits, referrals, fetchDashboard } = useUserStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const referralLink = `${window.location.origin}/register?r=${user?.referralCode}`;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Welcome, {user?.name}</h2>

      <div className="bg-gray-100 p-4 rounded shadow">
        <p><strong>Your Referral Code:</strong> {user?.referralCode}</p>
        <p><strong>Your Referral Link:</strong> {referralLink}</p>
        <p><strong>Total Credits:</strong> {credits}</p>
        <p><strong>Total Referrals:</strong> {referrals.length}</p>
      </div>

      <h3 className="mt-6 text-xl font-semibold">Referred Users</h3>
      <ul className="list-disc ml-5 mt-2">
        {referrals.map((r, i) => (
          <li key={i}>{r.referredUserEmail} - {r.status}</li>
        ))}
      </ul>
    </div>
  );
}
