export default function StatusBadge({ status }) {
  let bgColor = "bg-gray-200"
  let textColor = "text-gray-800"

  switch (status.toLowerCase()) {
    case "pending":
      bgColor = "bg-yellow-100"
      textColor = "text-yellow-800"
      break
    case "paid":
      bgColor = "bg-green-100"
      textColor = "text-green-800"
      break
    case "refunded":
      bgColor = "bg-red-100"
      textColor = "text-red-800"
      break
    case "charge back":
      bgColor = "bg-purple-100"
      textColor = "text-purple-800"
      break
    default:
      break
  }

  return <span className={`px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>{status}</span>
}
