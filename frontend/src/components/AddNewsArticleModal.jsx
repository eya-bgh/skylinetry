"use client"

import { useState } from "react"
import { UploadCloud, X } from "lucide-react"

const AddNewsArticleModal = ({ isOpen, onClose, onPublish }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [coverPhoto, setCoverPhoto] = useState(null)

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setCoverPhoto(e.target.files[0])
    }
  }

  const handleSubmit = () => {
    onPublish({ title, description, coverPhoto })
    setTitle("")
    setDescription("")
    setCoverPhoto(null)
    onClose()
  }

  const handleDiscard = () => {
    setTitle("")
    setDescription("")
    setCoverPhoto(null)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl p-6 relative">
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">Add new article</h2>

        {/* Upload Cover Photo */}
        <div className="mb-6">
          <label
            htmlFor="cover-photo-upload"
            className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            {coverPhoto ? (
              <img
                src={URL.createObjectURL(coverPhoto) || "/placeholder.svg"}
                alt="Cover Preview"
                className="max-h-full max-w-full object-contain rounded-lg"
              />
            ) : (
              <>
                <UploadCloud size={48} className="text-gray-400 mb-2" />
                <span className="text-gray-500 text-sm">Upload article cover photo</span>
              </>
            )}
            <input
              id="cover-photo-upload"
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="image/*"
            />
          </label>
        </div>

        {/* Article Title */}
        <div className="mb-4">
          <label htmlFor="article-title" className="block text-gray-700 text-sm font-medium mb-2">
            Article title
          </label>
          <input
            type="text"
            id="article-title"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ex: The Newest update on Skyline"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Article Description */}
        <div className="mb-6">
          <label htmlFor="article-description" className="block text-gray-700 text-sm font-medium mb-2">
            Article description
          </label>
          <textarea
            id="article-description"
            rows="5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={handleSubmit}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Publish
          </button>
          <button
            onClick={handleDiscard}
            className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Discard
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddNewsArticleModal
