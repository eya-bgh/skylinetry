"use client"

import { useNavigate, useLocation } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { LayoutGrid, Settings, ShoppingCart, FileText, Users, Newspaper, LogOut, Package, ChevronRight } from "lucide-react"

const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()

  const menuItems = [
    {
      icon: LayoutGrid,
      label: "Dashboard",
      path: "/",
      roles: ["Admin", "Master", "Team Leader", "Agent", "Service Provider"],
    },
    {
      icon: Newspaper,
      label: "Actualités",
      path: "/news",
      roles: ["Admin", "Master", "Team Leader", "Agent", "Service Provider"],
      manageRoles: ["Admin"],
    },
    {
      icon: ShoppingCart,
      label: "Commandes",
      path: "/orders",
      roles: ["Admin", "Master", "Team Leader", "Agent"],
      manageRoles: ["Admin", "Master"],
    },
    {
      icon: Package,
      label: "Produits",
      path: "/products",
      roles: ["Admin", "Master", "Team Leader", "Agent"],
    },
    {
      icon: Users,
      label: "Équipes",
      path: "/teams",
      roles: ['Admin', 'Master', 'Team Leader', 'Agent'],
      manageRoles: ["Admin", "Master"],
    },
    {
      icon: Settings,
      label: "Paramètres",
      path: "/settings",
      roles: ["Admin", "Master", "Team Leader", "Agent", "Service Provider"],
    },
    {
      icon: FileText,
      label: "Rapports",
      path: "/reports",
      roles: ["Admin", "Master"],
    }
  ]

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const filteredItems = menuItems.filter((item) => user && item.roles.includes(user.role))

  return (
    <div className="w-64 bg-white h-screen shadow-sm border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="text-xl font-semibold text-blue-500">Skyline</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 overflow-y-auto">
        {filteredItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path || 
                         (item.path !== "/" && location.pathname.startsWith(item.path))

          return (
            <div key={item.path} className="relative group">
              <button
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left mb-1 transition-colors ${
                  isActive 
                    ? "bg-blue-50 text-blue-600 font-medium" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon size={20} className={isActive ? "text-blue-500" : "text-gray-500"} />
                <span>{item.label}</span>
                {isActive && (
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l"></div>
                )}
              </button>

              {item.manageRoles?.includes(user?.role) && (
                <button
                  onClick={() => navigate(`${item.path}/manage`)}
                  className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded hover:bg-gray-100 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                  aria-label={`Gérer ${item.label}`}
                >
                  <Settings size={16} className="text-gray-500" />
                </button>
              )}
            </div>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <span className="text-blue-600 font-medium">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-gray-900 truncate">
              {user?.name || "Utilisateur"}
            </p>
            <p className="text-xs text-gray-500 capitalize">
              {user?.role || "Rôle"}
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-600 text-sm hover:bg-gray-100 px-3 py-1.5 rounded w-full transition-colors"
          aria-label="Déconnexion"
        >
          <LogOut size={16} className="text-gray-500" />
          <span>Déconnexion</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar