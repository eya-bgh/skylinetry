import { useState, useEffect } from 'react';
import { Search, Filter, ChevronDown, ChevronUp,ChevronRight, X, Clock, CheckCircle, Truck, AlertCircle } from 'lucide-react';
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

const OrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetail, setShowOrderDetail] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Mock data - replace with actual API call
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const mockOrders = [
          {
            id: "ORD-1001",
            customer: "Alex Johnson",
            date: "2023-05-15",
            amount: 149.99,
            status: "completed",
            items: 3,
            payment: "Credit Card",
            delivery: "Express"
          },
          {
            id: "ORD-1002",
            customer: "Maria Garcia",
            date: "2023-05-16",
            amount: 89.50,
            status: "shipped",
            items: 2,
            payment: "PayPal",
            delivery: "Standard"
          },
          {
            id: "ORD-1003",
            customer: "James Smith",
            date: "2023-05-17",
            amount: 210.00,
            status: "processing",
            items: 5,
            payment: "Credit Card",
            delivery: "Express"
          },
          {
            id: "ORD-1004",
            customer: "Sarah Williams",
            date: "2023-05-17",
            amount: 45.25,
            status: "pending",
            items: 1,
            payment: "Bank Transfer",
            delivery: "Standard"
          },
          {
            id: "ORD-1005",
            customer: "David Brown",
            date: "2023-05-18",
            amount: 320.75,
            status: "cancelled",
            items: 4,
            payment: "Credit Card",
            delivery: "Express"
          }
        ];
        
        setOrders(mockOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDetail(true);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      activeFilter === 'all' || 
      order.status === activeFilter;
    
    return matchesSearch && matchesFilter;
  });

  const statusConfig = {
    pending: { color: "bg-yellow-100 text-yellow-800", icon: <Clock size={16} /> },
    processing: { color: "bg-blue-100 text-blue-800", icon: <AlertCircle size={16} /> },
    shipped: { color: "bg-purple-100 text-purple-800", icon: <Truck size={16} /> },
    completed: { color: "bg-green-100 text-green-800", icon: <CheckCircle size={16} /> },
    cancelled: { color: "bg-red-100 text-red-800", icon: <X size={16} /> }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
            <p className="text-sm text-gray-500 mt-1">
              {orders.length} total orders
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by order ID or customer..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-500" />
              <select
                className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Orders List */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex-1">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 p-4 bg-gray-100 font-medium text-gray-700 border-b">
              <div className="col-span-2">Order ID</div>
              <div className="col-span-2">Customer</div>
              <div className="col-span-1">Date</div>
              <div className="col-span-1">Amount</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1">Items</div>
              <div className="col-span-2">Payment</div>
              <div className="col-span-1"></div>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No orders found matching your criteria.
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div 
                  key={order.id} 
                  className="grid grid-cols-12 gap-4 p-4 border-b hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleViewOrder(order)}
                >
                  <div className="col-span-2 font-medium text-blue-600">{order.id}</div>
                  <div className="col-span-2">{order.customer}</div>
                  <div className="col-span-1 text-sm text-gray-500">
                    {new Date(order.date).toLocaleDateString()}
                  </div>
                  <div className="col-span-1 font-medium">
                    ${order.amount.toFixed(2)}
                  </div>
                  <div className="col-span-2">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${statusConfig[order.status].color}`}>
                      {statusConfig[order.status].icon}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>
                  <div className="col-span-1">{order.items}</div>
                  <div className="col-span-2 text-sm">{order.payment}</div>
                  <div className="col-span-1 flex justify-end">
                    <ChevronRight size={18} className="text-gray-400" />
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <button 
              className="px-4 py-2 border rounded-lg disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <span className="text-sm text-gray-600">
              Page {currentPage} of {Math.ceil(filteredOrders.length / 10)}
            </span>
            <button 
              className="px-4 py-2 border rounded-lg disabled:opacity-50"
              disabled={currentPage >= Math.ceil(filteredOrders.length / 10)}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              Next
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default OrdersPage;