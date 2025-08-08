"use client"

import { Activity, Users, ShoppingCart, DollarSign, ArrowUpRight } from "lucide-react"
import Sidebar from "@/components/Sidebar"
import Navbar from "@/components/Navbar"
import StatsCard from "@/components/StatsCard"
import RecentOrdersTable from "@/components/RecentOrdersTable"
import TeamProgress from "@/components/TeamProgress"
import PerformanceChart from "@/components/PerformanceChart"

export default function DashboardPage() {
  // Données pour les cartes statistiques
  const statsData = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: +12.5,
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Active Users", 
      value: "1,234",
      change: +18.2,
      icon: Users,
      trend: "up"
    },
    {
      title: "New Orders",
      value: "324",
      change: -2.4,
      icon: ShoppingCart,
      trend: "down"
    },
    {
      title: "Team Activity",
      value: "86%",
      change: +4.3,
      icon: Activity,
      trend: "up"
    }
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 p-6 overflow-y-auto">
          {/* En-tête */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
            <div className="flex items-center gap-4">
              <select className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                <span>Generate Report</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          {/* Grille de statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <StatsCard 
                key={index}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                icon={stat.icon}
                trend={stat.trend}
              />
            ))}
          </div>

          {/* Graphique et tableau */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
              <PerformanceChart />
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <TeamProgress />
            </div>
          </div>

          {/* Tableau des commandes récentes */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <RecentOrdersTable />
          </div>
        </main>
      </div>
    </div>
  )
}