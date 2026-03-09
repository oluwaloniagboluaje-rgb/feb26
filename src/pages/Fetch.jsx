import React, { useEffect, useState } from 'react'
import axios from 'axios'


const Fetch = () => {
    const [name, setname] = useState("Nimi")

    const [number, setnumber] = useState(0)
    const [allUsers, setallUsers] = useState([])
    const [filter, setFilter] = useState([])
    const [searched, setSearched] = useState('')

    useEffect(() => {
        console.log("use effect ran")

        const makeRequest = async () => {
            try {
                let data = await axios.get('https://jsonplaceholder.typicode.com/users')
                console.log(data.data);
                setallUsers(data.data)
            } catch (error) {
                console.log(error);
            }
        }

        makeRequest()

    }, [name])
    useEffect(() => {
      const filterUsers=()=>{
        let copiedUsers = [...allUsers]
        let users =copiedUsers.filter(user=>user.username.includes(searched))

        setFilter(users)
      }
      filterUsers()
    }, [searched, allUsers])
    


    //without dependency array, use effect runs onload, 
    // and when any state changes in the component it runs again
    //empty dependency array->onload runs, when any state changes it doesnt run
    //dependency array with a state->onload it runs, it then runs when that particular state changes




    return (
        <>
        <input type="text" onChange={(e)=>setSearched(e.target.value)} />
            <button className='btn btn-primary' onClick={() => setname("ruth")}>{name}</button>
            <button className='btn btn-dark' onClick={() => setnumber(number + 1)}>{number}</button>


            <div className="d-flex flex-wrap gap-3">
                {filter.map((user,index) => (
                    <div className="col-md-4" key={index}>
                        <div className="card" style={{width: '18rem'}}>
                            <img src="hhh" className="card-img-top" alt="user" />
                            <div className="card-body">
                                <h5 className="card-title">{user.name}</h5>
                                <p className="card-text">{user.email}</p>
                                <p className="card-text">{user.phone}</p>
                                <a href="#" className="btn btn-primary">View Profile</a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Fetch
