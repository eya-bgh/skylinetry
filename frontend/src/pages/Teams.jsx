"use client"
import { useState, useEffect } from "react"
import { Eye, ChevronUp, ChevronDown, Loader, AlertCircle } from "lucide-react"
import { usersApi } from "../api/usersApi"

export default function TeamsPage() {
  const [teamData, setTeamData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedTeams, setExpandedTeams] = useState({})

  // Récupération des données depuis le backend
  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        setLoading(true)
        const response = await usersApi.getTeamHierarchy()
        
        if (response.data) {
          const data = Array.isArray(response.data) ? response.data : [response.data]
          setTeamData(data)
          
          // Développer le premier niveau par défaut
          const initialExpanded = {}
          data.forEach(team => {
            if (team.subordinates?.length > 0) {
              initialExpanded[team.id] = true
            }
          })
          setExpandedTeams(initialExpanded)
        }
      } catch (err) {
        console.error("Erreur de récupération des données:", err)
        setError("Erreur lors du chargement des données")
      } finally {
        setLoading(false)
      }
    }

    fetchTeamData()
  }, [])

  // Fonction pour aplatir la hiérarchie avec des clés uniques
  const getVisibleMembers = () => {
    if (!teamData) return []

    return teamData.flatMap(manager => {
      const members = [{
        ...manager,
        isSubordinate: false,
        uniqueKey: `manager-${manager.id}`
      }]

      if (expandedTeams[manager.id] && manager.subordinates) {
        manager.subordinates.forEach((sub, index) => {
          members.push({
            ...sub,
            isSubordinate: true,
            uniqueKey: `sub-${manager.id}-${sub.id || index}`
          })
        })
      }

      return members
    })
  }

  const visibleMembers = getVisibleMembers()

  const toggleExpand = (id) => {
    setExpandedTeams(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const handleView = (member) => {
    console.log("Détails du membre:", member)
    alert(`Détails:
Nom: ${member.name}
Rôle: ${member.role}
Points: ${member.points}
Email: ${member.email || 'Non spécifié'}`)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader className="animate-spin text-blue-500" size={32} />
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-800 p-4 rounded-lg mx-4 mt-4">
        <div className="flex items-center gap-2">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="mt-2 text-blue-600 hover:text-blue-800"
        >
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div className="p-4">
      {/* Tableau connecté au backend */}
      <div className="border rounded-lg overflow-hidden shadow-sm">
        {/* En-tête */}
        <div className="grid grid-cols-12 gap-4 p-3 bg-gray-100 font-medium border-b">
          <div className="col-span-7">Membre</div>
          <div className="col-span-2">Rôle</div>
          <div className="col-span-2">Points</div>
          <div className="col-span-1">Actions</div>
        </div>

        {/* Corps */}
        {visibleMembers.length > 0 ? (
          visibleMembers.map(member => (
            <div 
              key={member.uniqueKey}
              className="grid grid-cols-12 gap-4 p-3 border-b hover:bg-gray-50 items-center"
            >
              {/* Colonne Membre */}
              <div className="col-span-7 flex items-center">
                {member.isSubordinate && <span className="text-gray-400 mr-2">↳</span>}
                <img
                  src={member.avatar || '/default-avatar.png'}
                  className="w-8 h-8 rounded-full mr-3"
                  alt={member.name}
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = '/default-avatar.png'
                  }}
                />
                <div>
                  <p className="font-medium">{member.name}</p>
                  {member.email && (
                    <p className="text-xs text-gray-500">{member.email}</p>
                  )}
                </div>
              </div>

              {/* Colonne Rôle */}
              <div className="col-span-2">
                <span className={`text-xs px-2 py-1 rounded-full ${
                  member.role === 'Master' ? 'bg-purple-100 text-purple-800' :
                  member.role === 'Team Leader' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {member.role}
                </span>
              </div>

              {/* Colonne Points */}
              <div className="col-span-2 font-medium">
                {member.points?.toLocaleString() || '0'} pts
              </div>

              {/* Colonne Actions */}
              <div className="col-span-1 flex justify-end space-x-2">
                <button
                  onClick={() => handleView(member)}
                  className="text-blue-500 hover:text-blue-700 p-1"
                  title="Voir détails"
                >
                  <Eye size={18} />
                </button>
                
                {!member.isSubordinate && member.subordinates?.length > 0 && (
                  <button
                    onClick={() => toggleExpand(member.id)}
                    className="text-gray-500 hover:text-gray-700 p-1"
                    title={expandedTeams[member.id] ? "Réduire" : "Développer"}
                  >
                    {expandedTeams[member.id] ? (
                      <ChevronUp size={18} />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-gray-500">
            Aucun membre d'équipe trouvé
          </div>
        )}
      </div>
    </div>
  )
}