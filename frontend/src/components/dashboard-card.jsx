import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

export default function DashboardCard({ title, value, details, type = "profit" }) {
  const Icon = type === "profit" ? ArrowUpRight : ArrowDownRight
  const iconColor = type === "profit" ? "text-green-500" : "text-red-500"

  return (
    <Card className="bg-white shadow-sm rounded-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-gray-500 mt-2">
          {details.map((detail, index) => (
            <p key={index}>
              {detail.label}: {detail.value}
            </p>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
