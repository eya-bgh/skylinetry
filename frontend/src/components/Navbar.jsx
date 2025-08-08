import { Calendar, User, Award } from "lucide-react"

const Navbar = () => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          {/* Date */}
          <div className="flex items-center gap-2 text-blue-500">
            <Calendar size={20} />
            <span className="font-semibold">26 DECEMBER</span>
          </div>

          {/* User Code */}
          <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Code:</div>
              <div className="text-sm font-medium text-blue-600">Michael15</div>
            </div>
          </div>

          {/* Reputation */}
          <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <Award size={14} className="text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-500">Reputation</div>
              <div className="text-sm font-medium text-blue-600">
                40 <span className="text-xs">point</span>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="flex items-center gap-2">
          <span className="text-gray-700 font-medium">Welcome Back Jordan !</span>
          <span className="text-xl">👋</span>
        </div>
      </div>
    </div>
  )
}

export default Navbar
