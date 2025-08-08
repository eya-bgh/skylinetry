import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

export default function NewsCard({ title, description, date, coverPhotoUrl }) {
  return (
    <Card className="flex items-center justify-between p-4 mb-4 shadow-sm">
      <CardContent className="p-0 flex-1">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">{description}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </CardContent>
      <div className="ml-6 flex-shrink-0">
        <Image
          src={coverPhotoUrl || "/placeholder.svg?height=100&width=100&query=new product megaphone"}
          alt="New Product"
          width={100}
          height={100}
          className="rounded-lg object-cover bg-yellow-300 p-2"
        />
      </div>
    </Card>
  )
}
