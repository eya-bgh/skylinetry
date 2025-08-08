"use client"

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Eye, Edit, ChevronDown, ChevronUp } from "lucide-react"

const TeamMemberCard = ({ 
  member = {}, // Default empty object
  onView = () => {}, 
  onExpand = () => {}, 
  isExpanded = false, 
  isSubordinate = false
}) => {
  // Safe defaults for all required fields
  const {
    id = '',
    name = 'Unknown',
    role = 'Unassigned',
    points = 0,
    avatar = '',
    subordinates = []
  } = member

  const roleColors = {
    Master: "bg-purple-100 text-purple-800",
    "Team Leader": "bg-blue-100 text-blue-800",
    Agent: "bg-green-100 text-green-800",
    Unassigned: "bg-gray-100 text-gray-800"
  }

  return (
    <div 
      className={`
        grid grid-cols-12 items-center gap-4 p-4 
        ${isSubordinate ? 'border-t' : ''}
        hover:bg-gray-50 cursor-pointer transition-colors
      `}
      onClick={(e) => onView(e)}
    >
      {/* Member Info */}
      <div className="col-span-3 flex items-center gap-3">
        <div className="flex items-center gap-3">
          <button 
            className="action-button text-gray-400 hover:text-blue-500"
            onClick={(e) => {
              e.stopPropagation()
              onView(e)
            }}
          >
            <Eye size={18} />
          </button>
          <Avatar className="h-10 w-10">
            <AvatarImage src={avatar} />
            <AvatarFallback>
              {name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
        </div>
        <span className="font-medium truncate">{name}</span>
      </div>

      {/* Role */}
      <div className="col-span-2">
        <Badge 
          variant="outline"
          className={`capitalize ${roleColors[role] || roleColors.Unassigned}`}
        >
          {role}
        </Badge>
      </div>

      {/* Points */}
      <div className="col-span-2 font-medium">
        {points.toLocaleString()} pts
      </div>

      {/* Team Size */}
      <div className="col-span-2">
        {subordinates.length > 0 ? (
          <button 
            className="flex items-center gap-2 action-button"
            onClick={(e) => {
              e.stopPropagation()
              onExpand()
            }}
          >
            <span>{subordinates.length}</span>
            {isExpanded ? (
              <ChevronUp size={16} className="text-gray-400" />
            ) : (
              <ChevronDown size={16} className="text-gray-400" />
            )}
          </button>
        ) : (
          <span>0</span>
        )}
      </div>

      {/* Join Date */}
      <div className="col-span-2 text-sm text-gray-500">
        {member.joinDate ? new Date(member.joinDate).toLocaleDateString('fr-FR') : 'N/A'}
      </div>

      {/* Actions */}
      <div className="col-span-1 flex justify-end">
        <button 
          className="action-button text-gray-400 hover:text-yellow-500"
          onClick={(e) => {
            e.stopPropagation()
            // Handle edit
          }}
        >
          <Edit size={16} />
        </button>
      </div>
    </div>
  )
}

export default TeamMemberCard