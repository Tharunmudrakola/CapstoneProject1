import { useEffect, useState } from "react"
import axios from "axios"
import { useAuth } from "../stores/authStore"
import { useNavigate } from "react-router-dom"
import { toast } from "react-hot-toast"

function AuthorDashboard(){

  const [articles,setArticles] = useState([])
  const [selectedArticle,setSelectedArticle] = useState(null)

  const currentUser = useAuth((state)=>state.currentUser)
  const logout = useAuth((state)=>state.logout)

  const navigate = useNavigate()

  const handleLogout = async ()=>{

    const res = await logout()

    if(res?.success){
      toast.success("Logged out successfully")
      navigate("/login")
    }

  }

  const getAuthorArticles = async ()=>{

    try{

      const res = await axios.get(
        `http://localhost:4000/author-api/articles/${currentUser?._id}`,
        {withCredentials:true}
      )

      setArticles(res?.data?.payload || [])

    }catch(err){
      console.log(err)
      toast.error("Failed to load articles")
    }

  }

  useEffect(()=>{

    if(currentUser?._id){
      getAuthorArticles()
    }

  },[currentUser])

  return(

    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold">
          My Articles
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>


      {/* Articles Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {articles.map((article)=>(
          
          <div
            key={article._id}
            className="bg-white shadow-md rounded-lg p-4"
          >

            <h2 className="text-xl font-semibold mb-2">
              {article.title}
            </h2>

            <p className="text-gray-600 text-sm">
              {article?.content?.slice(0,100)}...
            </p>

            <button
              className="text-blue-500 mt-3"
              onClick={()=>setSelectedArticle(article)}
            >
              Read More →
            </button>

          </div>

        ))}

      </div>


      {/* Full Article Section */}
      {selectedArticle && (

        <div className="mt-10 bg-white shadow-lg p-6 rounded-lg">

          <h2 className="text-2xl font-bold mb-4">
            {selectedArticle.title}
          </h2>

          <p className="text-gray-700 mb-6">
            {selectedArticle.content}
          </p>

          <h3 className="text-xl font-semibold mb-4">
            Comments
          </h3>

          {(selectedArticle.comments || []).length === 0 && (
            <p>No comments yet</p>
          )}

          {(selectedArticle.comments || []).map((comment,index)=>(
            
            <div
              key={index}
              className="border p-3 rounded mb-3"
            >

              <p className="font-semibold">
                {comment.username}
              </p>

              <p className="text-gray-600">
                {comment.comment}
              </p>

            </div>

          ))}

          <button
            className="mt-4 text-red-500"
            onClick={()=>setSelectedArticle(null)}
          >
            Close Article
          </button>

        </div>

      )}

    </div>

  )
}

export default AuthorDashboard