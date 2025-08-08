import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AgentListItem({ name, role, points, avatarUrl }) {
  return (
    <div className="flex items-center justify-between py-2 border-b last:border-b-0">
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarImage src={avatarUrl || "/placeholder.svg?height=32&width=32&query=agent avatar"} />
          <AvatarFallback>
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium text-sm">{name}</p>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
      <span className="text-sm font-semibold text-blue-600">{points} point</span>
    </div>
  )
}
