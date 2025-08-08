import { User } from "lucide-react"

const NewsCard = ({ title, description, date, author = "Admin", isNew = true }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4 relative">
      {isNew && (
        <div className="absolute -top-2 -right-2 bg-yellow-400 text-black px-3 py-1 rounded-lg font-bold text-sm transform rotate-12 shadow-lg">
          NEW PRODUCT
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900 pr-8">{title}</h3>
        <span className="text-sm text-gray-500 whitespace-nowrap">{date}</span>
      </div>

      <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>

      <div className="flex items-center gap-2 text-sm text-gray-500">
        <User size={14} />
        <span>By {author}</span>
      </div>
    </div>
  )
}

export default NewsCard