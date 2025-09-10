// import { useEffect, useState } from "react"

// function Body(){
//     const [profile,setprofile]=useState([]);
//     const [numberofprofile,setnumberofprofile]=useState("")
//     async function generateprofile(count){
      
//       const response= await fetch(`https://api.github.com/users?per_page=${count}`);
//     //   const random1= Math.floor(Math.random()*1000+1);
//     //   const response=await fetch(`https://api.github.com/users?since={random1}?per_page={count}`);
//        const data= await  response.json();

//        setprofile(data);
//     }
//     useEffect(()=>{
//         generateprofile();
//     },[]);


    
//      return (
//         <div className="in">
//         <input type="text" className="num" value={numberofprofile} placeholder="" onChange={(e)=>setnumberofprofile(e.target.value)}></input>
//         <button  onClick={()=>generateprofile(Number(numberofprofile))}>Search profile</button>
//         <div className="profile">
//     {
//         profile.map((value)=>{
//            return 
//            ( <div key={value.id} className="cards">
//             <img src={value. avatar_url}></img>
//             <h2>{value.login} </h2>
//             <a href={value.html_url} target="_blank">Profile</a>
//             </div>)
           
        
//         })
//     }
//         </div>
//         </div>
//     )

// }
// export default Body;




// import { useEffect, useState } from "react";

// function Body() {
//   const [profile, setProfile] = useState([]);
//   const [numberOfProfile, setNumberOfProfile] = useState("");

//   async function generateProfile(count) {
//       const random1= Math.floor(Math.random()*1000+1);
//        response=await fetch(`https://api.github.com/users?since={random1}?per_page={count}`);
//     try {
//         const random1= Math.floor(Math.random()*1000+1);
//         response=await fetch(`https://api.github.com/users?since={random1}?per_page={count}`);
//     //   const response = await fetch(`https://api.github.com/users?per_page=${count}`);
//     //   const data = await response.json();
//       setProfile(data);
//     } catch (error) {
//       console.error("Error fetching profiles:", error);
//     }
//   }

//   useEffect(() => {
//     generateProfile(10); // Default number of profiles to fetch
//   }, []);

//   return (
//     <div className="in">
//       <input type="text" className="num" value={numberOfProfile} placeholder=""
//         onChange={(e) => setNumberOfProfile(e.target.value)}
//       />
//       <button onClick={() => generateProfile(Number(numberOfProfile))}>Search profile</button>
//       <div className="profile">
//         {profile.map((value) => (
//           <div key={value.id} className="cards">
//             <img src={value.avatar_url} alt={value.login} />
//             <h2>{value.login}</h2>
//             <a href={value.html_url} target="_blank" rel="noopener noreferrer">
//               Profile
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Body;




// import { useEffect, useState } from "react";

// function Body() {
//   const [profile, setProfile] = useState([]);
//   const [numberOfProfile, setNumberOfProfile] = useState("");

//   async function generateProfile(count) {
//     try {
//       const random1 = Math.floor(Math.random() * 1000 + 1);
//       const response = await fetch(
//         `https://api.github.com/users?since=${random1}&per_page=${count}`
//       );
//       const data = await response.json();
//       setProfile(data);
//     } catch (error) {
//       console.error("Error fetching profiles:", error);
//     }
//   }

//   useEffect(() => {
//     generateProfile(10); // Default number of profiles to fetch
//   }, []);

//   return (
//     <div className="in">
//       <input
//         type="text"
//         className="num"
//         value={numberOfProfile}
//         placeholder="Enter number of profiles"
//         onChange={(e) => setNumberOfProfile(e.target.value)}
//       />
//       <button onClick={() => generateProfile(Number(numberOfProfile))}>
//         Search profile
//       </button>
//       <div className="profile">
//         {profile.map((value) => (
//           <div key={value.id} className="cards">
//             <img src={value.avatar_url} alt={value.login} />
//             <h2>{value.login}</h2>
//             <a href={value.html_url} target="_blank" rel="noopener noreferrer">
//               Profile
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Body;

// import { useEffect, useState } from "react";

// function Body() {
//   const [profile, setProfile] = useState([]);
//   const [numberOfProfile, setNumberOfProfile] = useState("");

//   async function generateProfile(count) {
//     try {
//       const random1 = Math.floor(Math.random() * 1000 + 1);
//       const response = await fetch(
//         `https://api.github.com/users?since=${random1}&per_page=${count}`
//       );
//       const data = await response.json();
//       setProfile(data);
//     } catch (error) {
//       console.error("Error fetching profiles:", error);
//     }
//   }

//   useEffect(() => {
//     generateProfile(10); // Default number of profiles to fetch
//   }, []);

//   return (
//     <div className="in">
//       <input
//         type="text"
//         className="num"
//         value={numberOfProfile}
//         placeholder="Enter number of profiles"
//         onChange={(e) => setNumberOfProfile(e.target.value)}
//       />
//       <button onClick={() => generateProfile(Number(numberOfProfile))}>
//         Search profile
//       </button>
//       <div className="profile">
//         {profile.map((value) => (
//           <div key={value.id} className="cards">
//             <img src={value.avatar_url} alt={value.login} />
//             <h2>{value.login}</h2>
//             <a href={value.html_url} target="_blank" rel="noopener noreferrer">
//               Profile
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Body;




import { useEffect, useState } from "react";

function Body() {
  const [profile, setProfile] = useState([]);
  const [numberOfProfile, setNumberOfProfile] = useState("");

  async function generateProfile(count) {
    try {
      const random1 = Math.floor(Math.random() * 1000 + 1);
      const response = await fetch(
        `https://api.github.com/users?since=${random1}&per_page=${count}`
      );
      const data = await response.json();
      setProfile(data);
    } catch (error) {
      console.error("Error fetching profiles:", error);
    }
  }

  useEffect(() => {
    generateProfile(10); 
  }, []);

  return (
    <div className="in">
      <input
        type="text"
        className="num"
        value={numberOfProfile}
        placeholder=""
        onChange={(e) => setNumberOfProfile(e.target.value)}
      />
      <button onClick={() => generateProfile(Number(numberOfProfile))}>
        Search profile
      </button>
      <div className="profile">
        {profile.map((value) => (
          <div key={value.id} className="cards">
            <img src={value.avatar_url} alt={value.login} />
            <h2>{value.login}</h2>
            <a href={value.html_url} target="_blank" rel="noopener noreferrer">
              Profile
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Body;