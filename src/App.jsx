// // import React, { useState } from 'react'
//  import Button from './components/Button'
// // import Navbar from './components/Navbar'

// // const App = () => {
// //   let designObj= {color:"red", backgroundColor:"blue"}
// //   let nameofUser = "Nimi"
// //   const pressMe=()=>{
// // alert(`this button has been pressed`)
// // setnum(num+1)
// // setnum(newName)
// // }



// // useState
// // const [num, setnum] = useState(0)
// // const [name, setname] = useState("Nimi")

// // return (
// //   <>

// //   <Navbar/>


// //   <h1 style={designObj}>My First React app</h1>



// {/* <h1 className='bg-primary text-warning'>{"I am a girl"}</h1>  */ }
// // <h1 className='bg-primary text-warning'>{2+2}</h1>
// {/* <h1 className='bg-primary text-warning'>{nameOfUser}</h1> */ }



// // <Button/>
// // <Button/>
// // <Button/>




// {/* <button className='btn btn-dark' onClick={()=>pressMe("Nimi")}>
//       Press the button
//     </button> */}

// //     <button className='btn btn-dark' onClick={()=>setnum(num+1)("Nimi")}>
// //     {num}
// //     </button>


// //     <h1>{name}</h1>

// //     <button className='btn btn-dark' onClick={()=>setname("ruth")}>
// //       Click me to change name</button>

// //     </>

// //   )
// // }

// // export default App

// import React, { useState } from 'react'

// const App = () => {
//   const [firstName, setfirstName] = useState("")
//   const [lastName, setlastName] = useState("")
//   const [email, setemail] = useState("")
//   const [profilePicture, setprofilePicture] = useState("")
//   const [allUsers, setallUsers] = useState([])
//   const [editIndex, setEditIndex] = useState(null)




//   // const seeValue=(event)=>{
//   //   console.log(event.target.value);
//   //   setfirstName(event.target.value)
//   // }

//   const submitUser = () => {
//     // console.log('hellooo')
//     let user = {
//       firstName,
//       lastName,
//       email,
//       profilePicture
//     }
//     console.log(user);
//     let newAllUsers = [...allUsers, user]
//     setallUsers(newAllUsers)
//   }


//   const deleteUser=(index)=>{

//     let newAllUsers = [...allUsers]
//     newAllUsers.splice(index,1)
//     setallUsers(newAllUsers)


//   }

//     const editUser = (index) => {
//     const user = allUsers[index]
//     setfirstName(user.firstName)
//     setlastName(user.lastName)
//     setemail(user.email)
//     setprofilePicture(user.profilePicture)
//     setEditIndex(index)
//   }

//   const saveChanges = () => {
//     if (editIndex !== null) {
//       let newAllUsers = [...allUsers]
//       newAllUsers[editIndex] = {
//         firstName,
//         lastName,
//         email,
//         profilePicture
//       }
//       setallUsers(newAllUsers)
//       setEditIndex(null)
//     }
//   }
// const shout=(name)=>{
//   alert(`shoutingg ${name}`)
// }

//   return (
//     <>

//     <Button title="Stop" color="btn-danger" func={shout}/>
//     <Button title="Go" color="btn-success"/>
//     <Button title="Get ready" color="btn-warning"/>


//     <br />




//       <input type="text" placeholder='first name' onChange={(e) => setfirstName(e.target.value)} />
//       <input type="text" placeholder='last name' onChange={(e) => setlastName(e.target.value)} />
//       <input type="text" placeholder='email' onChange={(e) => setemail(e.target.value)} />
//       <input type="text" placeholder='profile picture' onChange={(e) => setprofilePicture(e.target.value)} />

//       <button onClick={() => submitUser()}> Submit</button>

//       <hr />

//       <div>
//         {
//           allUsers.map((user, index) => (
//             <div className="card" style={{ width: "18rem" }} key={index}>
//               <img src="..." className="card-img-top" alt="..." />
//               <div className="card-body">
//                 <h5 className="card-title">{user.firstName + "" + user.lastName}</h5>
//                 <p className="card-text">{user.email}</p>

//                 <div>
//                   <button className='btn btn-dark' data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={() => editUser(index)}>Edit</button>
//                   <button className='btn btn-danger' onClick={()=>deleteUser(index)}>Delete</button>
//                 </div>
//               </div>
//             </div>
//           ))
//         }
//       </div>


// {/* <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
//   Launch demo modal
// </button> */}

// <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
//   <div className="modal-dialog">
//     <div className="modal-content">
//       <div className="modal-header">
//         <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
//         <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//       </div>
//       <div className="modal-body">
//         <input type="text" placeholder='first name' value={firstName} onChange={(e) => setfirstName(e.target.value)} />
//       <input type="text" placeholder='last name' value={lastName} onChange={(e) => setlastName(e.target.value)} />
//       <input type="text" placeholder='email' value={email} onChange={(e) => setemail(e.target.value)} />
//       <input type="text" placeholder='profile picture' value={profilePicture} onChange={(e) => setprofilePicture(e.target.value)} />

//       </div>
//       <div className="modal-footer">
//         <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
//         <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={() => saveChanges()}>Save changes</button>
//       </div>
//     </div>
//   </div>
// </div>

//     </>
//   )
// }

// export default App

import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import About from './pages/About'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Notfound from './pages/Notfound'
// import Fetch from './pages/Fetch'
import Formikk from './pages/Formikk'
import LoginPage from './pages/Login'
import AuthGuard from './auth/AuthGuard'
import Cookies from 'universal-cookie'
import AddProduct from './pages/AddProduct'

const App = () => {
    const cookies = new Cookies();

      const isAuth = cookies.get("token");


  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route index element={<Home />} />

        <Route element={<AuthGuard isAuth={isAuth} />}>
          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/fetch" element={<Fetch />} /> */}
          <Route path="/formikk" element={<Formikk />} />
                    <Route path="/addproduct" element={<AddProduct/>} />


          {/* programmatic redirection */}
          <Route path="/sp-contact" element={<Navigate to={"/contact"} />} />

          {/* dynamic routes */}
          <Route path="/profile/:username" element={<Profile />} />
        </Route>

        {/* nested/children routes */}

        {/* wildcard routing */}
        <Route path="*" element={<Notfound />} />
      </Routes>
    </>
  );
};
export default App