"use client"

// Version 1 : Si vous utilisez un composant personnalisé
const Avatar = ({ src, name }) => {
  return (
    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
      {src ? (
        <img 
          src={src} 
          alt={name || "User"} 
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <span className="text-gray-600 font-medium">
          {name ? name.charAt(0).toUpperCase() : "U"}
        </span>
      )}
    </div>
  )
}

export default Avatar // Export par défaut ajouté ici