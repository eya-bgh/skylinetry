"use client"

import { ArrowUpRight } from "lucide-react"

const RecentOrdersTable = () => {
  const orders = [
    { id: "#281209", customer: "John Smith", date: "12 Jul 2023", amount: "$1,250.00", status: "Paid" },
    { id: "#281208", customer: "Sarah Johnson", date: "11 Jul 2023", amount: "$890.50", status: "Pending" },
    { id: "#281207", customer: "Michael Brown", date: "10 Jul 2023", amount: "$2,150.00", status: "Paid" }
  ]

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Recent Orders</h2>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b border-gray-200">
              <th className="pb-3 font-medium">Order ID</th>
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 text-sm font-medium text-gray-900">{order.id}</td>
                <td className="py-4 text-sm text-gray-600">{order.customer}</td>
                <td className="py-4 text-sm text-gray-600">{order.date}</td>
                <td className="py-4 text-sm text-gray-900">{order.amount}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    order.status === "Paid" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-yellow-100 text-yellow-800"
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-4">
                  <button className="text-blue-600 hover:text-blue-800">
                    <ArrowUpRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RecentOrdersTable