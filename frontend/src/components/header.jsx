import Image from "next/image"
import { CalendarDays, User, Award } from "lucide-react"

export default function Header() {
  const today = new Date()
  const options = { day: "numeric", month: "long" }
  const formattedDate = today.toLocaleDateString("en-US", options).toUpperCase()

  return (
    <header className="flex items-center justify-between p-4 border-b bg-white">
      <div className="flex items-center gap-4">
        <Image src="/placeholder.svg?height=32&width=32" alt="Skyline Logo" width={32} height={32} />
        <span className="text-xl font-semibold">Skyline</span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <CalendarDays className="h-4 w-4" />
          <span>{formattedDate}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
          <User className="h-4 w-4" />
          <span>Code: Michael15</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
          <Award className="h-4 w-4" />
          <span>Reputation 40 point</span>
        </div>
      </div>
      <div className="text-lg font-medium">Welcome Back Jordan! 👋</div>
    </header>
  )
}
