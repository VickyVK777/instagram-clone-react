import React from 'react'
import { useState, useEffect } from 'react'

function Suggestions() {

    const [profile, setProfile] = useState(null);
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {

        fetch('http://localhost:3000/profile')
            .then((data) => data.json())
            .then((data) => setProfile(data))
            .catch((err) => console.log(err))

        fetch('http://localhost:3000/suggestions')
            .then((data) => data.json())
            .then((data) => setSuggestions(data))
            .catch((err) => console.log(err))
    }, [])


    return (
        <div>
            <div className="suggestions w-75 m-5">
                {profile ?
                    <div className="d-flex">
                        <img className="dp rounded-circle" src={profile.profile_pic} alt="profile" width="30px" height="30px" />
                        <h5>{profile.username}</h5>
                        <small className="ms-auto text-primary">Switch</small>
                    </div>
                    : <p>Loading...</p>}
            </div>


            <div className="suggestions2 w-75 m-5">
                <div className="d-flex">
                    <p>Suggested For You</p>
                    <b className="ms-auto">See All</b>
                </div>
            </div>


            {suggestions.length > 0 ?
                (   
                    <div className="suggestions3 w-75 m-5">{suggestions.map((suggestion) => (
                        <div className="my-2" key={suggestion.id}>
                            <div className="d-flex">
                                <img className="dp rounded-circle" src={suggestion.profile_pic} alt="profile" width="30px" height="30px" />
                                <h5>{suggestion.username}</h5>
                                <p className="text-primary ms-auto">Follow</p>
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

export default Suggestions