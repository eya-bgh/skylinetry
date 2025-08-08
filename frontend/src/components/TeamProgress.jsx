"use client"

import { Users, ArrowUpRight } from "lucide-react"

const TeamProgress = () => {
  const teamMembers = [
    { name: "John Smith", role: "Master", progress: 85 },
    { name: "Sarah Johnson", role: "Team Leader", progress: 62 },
    { name: "Michael Brown", role: "Agent", progress: 45 }
  ]

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Team Progress</h2>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
          <span>View All</span>
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="space-y-4">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <Users size={18} />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-medium truncate">{member.name}</h4>
              <p className="text-sm text-gray-500 capitalize">{member.role}</p>
            </div>
            
            <div className="w-24">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600" 
                  style={{ width: `${member.progress}%` }}
                />
              </div>
              <span className="text-xs text-gray-500 mt-1 block text-right">
                {member.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TeamProgress