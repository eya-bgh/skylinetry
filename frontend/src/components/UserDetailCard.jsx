"use client"

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const UserDetailCard = ({ user }) => {
  return (
    <div className="p-6">
      <div className="flex flex-col items-center mb-6">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h3 className="text-2xl font-bold">{user.name}</h3>
        <Badge 
          variant={
            user.role === "Master" ? "default" :
            user.role === "Team Leader" ? "secondary" : "outline"
          }
          className="capitalize mt-2"
        >
          {user.role}
        </Badge>
      </div>

      <div className="space-y-4">
        <div className="border-b pb-4">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Contact Information</h4>
          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <span className="text-gray-500">Email:</span>
              <span>{user.email}</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-gray-500">Phone:</span>
              <span>{user.phone}</span>
            </p>
          </div>
        </div>

        <div className="border-b pb-4">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Performance</h4>
          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <span className="text-gray-500">Points:</span>
              <span className="font-medium">{user.points.toLocaleString()} pts</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-gray-500">Team Size:</span>
              <span>{user.subordinates?.length || 0} members</span>
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-2">Details</h4>
          <p className="flex items-center gap-2">
            <span className="text-gray-500">Join Date:</span>
            <span>{new Date(user.joinDate).toLocaleDateString()}</span>
          </p>
        </div>
      </div>

      <div className="mt-8 flex justify-end gap-3">
        <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
          Edit Profile
        </button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Message
        </button>
      </div>
    </div>
  )
}

export default UserDetailCard