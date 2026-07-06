import React from 'react'
import { useState , useEffect } from 'react'

function Posts() {

    const [posts, setPosts] = useState([]);

    useEffect(()=>{

        fetch('http://localhost:3000/posts')
        .then((data) => data.json()) //getting the data from the json server and converting it into json format
        .then((data) => setPosts(data)) //setting the data into the posts state
        .catch(err => console.log(err))

    },[])

  return (
    <div className='d-flex justify-content-center'>
        {posts.length > 0 ? 
        (
        <div>{posts.map((post)=>(
            <div className="my-3"key={post.id}>
                <div className= "profile-pic d-flex">
                    <img className = "dp rounded-circle" src={post.user.profile_pic} alt="profile" width="30px" height="30px"/>
                    <h5>{post.user.username}</h5>
                </div>
                <img className="image" src={post.image} alt="post"/>
                <div>
                    <i className="bi bi-heart"></i>
                    <i className="bi bi-chat"></i>
                    <i className="bi bi-send"></i>

                    <i className="Save bi bi-bookmark"></i>
                </div>
                <div>
                    <h6>{post.likes} likes</h6>
                    <p>{post.caption}</p>
                </div>
            </div>
        )
        )}</div>
        ) :
        (
        <div>Loading...</div>
        )
        }
    </div>
  )
}

export default Posts