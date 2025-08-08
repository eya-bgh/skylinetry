"use client"

import { useState } from "react"
import { Eye, ChevronUp, ChevronDown } from "lucide-react"

const TeamMember = ({ id, name, role, teamSize, createdAt, avatar, agents = [], level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(true)

  const getRoleColor = (role) => {
    switch (role.toLowerCase()) {
      case "master":
        return "text-blue-500"
      case "team leader":
        return "text-green-500"
      case "agent":
        return "text-orange-500"
      default:
        return "text-gray-500"
    }
  }

  const getTeamSizeColor = (role) => {
    switch (role.toLowerCase()) {
      case "master":
        return "text-blue-600"
      case "team leader":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className={`${level > 0 ? "ml-8 border-l border-gray-200 pl-4" : ""}`}>
      <div className="bg-white rounded-lg p-4 mb-2 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={avatar || "/placeholder.svg?height=40&width=40"} alt={name} className="w-10 h-10 rounded-full" />
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900">{name}</span>
              <span className={`text-sm font-medium ${getRoleColor(role)}`}>{role}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {teamSize && (
              <div className="text-sm text-gray-600">
                Team size:{" "}
                <span className={`font-semibold ${getTeamSizeColor(role)}`}>
                  {teamSize.toString().padStart(2, "0")}
                </span>
              </div>
            )}
            <div className="text-sm text-gray-600">
              Created on: <span className="text-blue-500 font-medium">{createdAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
              {agents && agents.length > 0 && (
                <button onClick={() => setIsExpanded(!isExpanded)} className="text-gray-400 hover:text-gray-600">
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Render agents/sub-members */}
      {isExpanded && agents && agents.length > 0 && (
        <div className="space-y-2">
          {agents.map((agent) => (
            <TeamMember
              key={agent.id}
              id={agent.id}
              name={agent.name}
              role={agent.role}
              teamSize={agent.teamSize}
              createdAt={agent.createdAt}
              avatar={agent.avatar}
              agents={agent.agents}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TeamMember
