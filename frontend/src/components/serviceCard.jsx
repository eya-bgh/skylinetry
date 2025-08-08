"use client"

import { Edit2, Trash2, ShoppingCart } from "lucide-react"

const ServiceCard = ({ service, editable, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all">
      <div className="relative h-40 bg-gray-50">
        {service.image ? (
          <img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <span className="text-gray-400 text-sm">No Image</span>
          </div>
        )}
        <div className="absolute bottom-2 right-2 bg-white/90 px-2 py-1 rounded text-sm font-medium">
          {service.communicationRate}% commission
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg truncate">{service.title}</h3>
          {editable && (
            <div className="flex gap-1">
              <button 
                onClick={onEdit}
                className="text-gray-400 hover:text-blue-500 p-1"
                aria-label="Edit service"
              >
                <Edit2 size={16} />
              </button>
              <button 
                onClick={onDelete}
                className="text-gray-400 hover:text-red-500 p-1"
                aria-label="Delete service"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{service.description}</p>
        
        <button className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <ShoppingCart size={16} />
          <span>Order Service</span>
        </button>
      </div>
    </div>
  )
}

export default ServiceCard