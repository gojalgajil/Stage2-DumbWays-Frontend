import { useParams } from "react-router-dom"

export default function About(){
    const {postId} = useParams();

    return(
    <div className="mt-8 border rounded bg-gray-200" >
        <h1 className="text-2xl font-semibold mb-2">Post Detail</h1>
        <p className="text-orange-400">Showing details for post ID: <span className="font-mono text-black">{postId}</span></p>
    </div>
    )
}