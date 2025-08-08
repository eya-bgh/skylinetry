"use client"

import { useState, useEffect } from "react"
import { Search, Plus, Loader } from "lucide-react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import ServiceCard from "../components/serviceCard"
import AddServiceModal from "../components/addServiceModel" 
import { servicesApi } from "../api/servicesApi"

const ServicesPage = () => {
  const [services, setServices] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState(null)

  const fetchServices = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await servicesApi.getAll()
      setServices(response.data)
    } catch (err) {
      console.error("Error fetching services:", err)
      setError("Failed to load services.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchServices()
  }, [])

  const handleAddServiceSuccess = (newService) => {
    setServices([...services, newService])
    setIsModalOpen(false)
  }

  const filteredServices = services.filter(
    (service) =>
      service.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Services Catalog</h1>

            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search services..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                <Plus size={18} />
                <span>New Service</span>
              </button>
            </div>
          </div>

          {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">{error}</div>}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader className="animate-spin text-blue-500" size={32} />
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <p className="text-gray-500">No services found</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Create your first service
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service._id || service.id} // Use _id if available from MongoDB, fallback to id
                  service={service}
                  editable={true}
                  onEdit={() => console.log("Edit", service._id || service.id)}
                  onDelete={() => console.log("Delete", service._id || service.id)}
                />
              ))}
            </div>
          )}
        </main>

        <AddServiceModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSuccess={handleAddServiceSuccess}
        />
      </div>
    </div>
  )
}

export default ServicesPage
