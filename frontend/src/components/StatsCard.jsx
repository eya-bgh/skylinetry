"use client"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
export default function StatsCard({ title, value, change, icon: Icon, trend }) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
          <Icon className="text-blue-600" size={20} />
        </div>
      </div>
      <div className={`mt-3 flex items-center text-sm ${
        trend === "up" ? "text-green-600" : "text-red-600"
      }`}>
        {trend === "up" ? (
          <ArrowUpRight size={16} className="mr-1" />
        ) : (
          <ArrowDownRight size={16} className="mr-1" />
        )}
        <span>{Math.abs(change)}% vs last period</span>
      </div>
    </div>
  )
}