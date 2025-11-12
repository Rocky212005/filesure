import API from "../api/api";
import useUserStore from "../store/useUserStore";

export default function Purchase() {
  const { fetchDashboard } = useUserStore();

  const handleBuy = async () => {
    await API.post("/purchase/buy");
    alert("Purchase successful!");
    fetchDashboard();
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-2xl font-semibold mb-4">Buy a Product</h2>
      <button onClick={handleBuy} className="bg-blue-600 text-white px-4 py-2 rounded">
        Simulate Purchase
      </button>
    </div>
  );
}
