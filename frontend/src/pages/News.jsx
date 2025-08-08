"use client"

import { useState, useEffect } from "react"
import { Search, Plus, Loader } from "lucide-react"
import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import NewsCard from "../components/NewsCard"
import AddNewsModal from "../components/AddNewsArticleModal" // Corrected import name
import { newsApi } from "../api/newsApi" // Import newsApi

const NewsPage = () => {
  const [articles, setArticles] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState(null)

  const fetchNews = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await newsApi.getAll()
      setArticles(response.data)
    } catch (err) {
      console.error("Error fetching news:", err)
      setError("Failed to load news articles.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [])

  const handlePublishNews = async ({ title, description, coverPhoto }) => {
    setLoading(true)
    setError(null)
    try {
      const formData = new FormData()
      formData.append("title", title)
      formData.append("description", description)
      if (coverPhoto) {
        formData.append("coverPhoto", coverPhoto)
      }

      const response = await newsApi.create(formData)
      setArticles([response.data, ...articles]) // Add new article to the top
      setIsModalOpen(false)
    } catch (err) {
      console.error("Error publishing news:", err)
      setError(err.response?.data?.message || "Failed to publish news article.")
    } finally {
      setLoading(false)
    }
  }

  const filteredArticles = articles.filter(
    (article) =>
      article.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Company News</h1>

            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search news..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                <Plus size={18} />
                <span>Add News</span>
              </button>
            </div>
          </div>

          {error && <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">{error}</div>}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader className="animate-spin text-blue-500" size={32} />
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <p className="text-gray-500">No news articles found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <NewsCard
                  key={article._id || article.id} // Use _id if available from MongoDB, fallback to id
                  article={article}
                />
              ))}
            </div>
          )}
        </main>

        <AddNewsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onPublish={handlePublishNews} // Changed onSuccess to onPublish as per modal prop
        />
      </div>
    </div>
  )
}

export default NewsPage
