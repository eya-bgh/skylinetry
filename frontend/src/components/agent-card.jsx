"use client"

import { useState } from "react" 
import { ChevronUp, ChevronDown } from "lucide-react"
import Avatar from "./Avatar" 

const TeamMemberCard = ({ member, searchTerm, level = 0 }) => {
  const [expanded, setExpanded] = useState(level === 0)

  // Filter subordinates recursively
  const filteredSubordinates =
    member.subordinates?.filter(
      (sub) => sub.name.toLowerCase().includes(searchTerm) || sub.role.toLowerCase().includes(searchTerm),
    ) || []

  const shouldRender =
    searchTerm === "" ||
    member.name.toLowerCase().includes(searchTerm) ||
    member.role.toLowerCase().includes(searchTerm) ||
    filteredSubordinates.length > 0

  if (!shouldRender) return null

  return (
    <div className={`${level > 0 ? "ml-6 border-l-2 border-gray-200 pl-4" : ""}`}>
      <div className="flex items-center p-3 hover:bg-gray-50 rounded-lg">
        {/* Assuming Avatar component exists and handles src/name */}
        <Avatar src={member.avatar} name={member.name} className="mr-3" />

        <div className="flex-1 min-w-0">
          <h4 className="font-medium truncate">{member.name}</h4>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                member.role === "Master"
                  ? "bg-purple-100 text-purple-800"
                  : member.role === "Team Leader"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-gray-100 text-gray-800"
              }`}
            >
              {member.role}
            </span>
            <span className="text-xs text-gray-500">{member.points} pts</span>
          </div>
        </div>

        {member.subordinates?.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-gray-600 ml-2"
            aria-label={expanded ? "Collapse" : "Expand"}
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        )}
      </div>

      {expanded &&
        filteredSubordinates.map((sub) => (
          <TeamMemberCard key={sub.id} member={sub} searchTerm={searchTerm} level={level + 1} />
        ))}
    </div>
  )
}

export default TeamMemberCard
