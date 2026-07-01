// import React from 'react'
// import { useContext } from 'react'
// import { DoctorContext } from '../../context/DoctorContext'

// const DoctorProfile = () => {

//   const {dToken, profileData, setProfileData,getProfileData} = useContext(DoctorContext);
//   const {currency, backendUrl} = useContext(AppContext);  
//   useEffect(() => {
//     if (dToken) {
//       getProfileData();
//     }
//   }, [dToken]);
//   return (
//     <div>
//       <div>
//         <div>
//           <img src= {profileData.image} alt="" />

//         </div>
//          {/* doc info name degree experience */}
//           <p>{profileData.name}</p>
//           <div>
//             <p>{profileData.degree}</p>-{profileData.speciality}
//            <button>{profileData.experience}</button>
           
            
//           </div>
//           {/* doc about */}
//           <div>
//             <p>About</p>
//             <p>{profileData.about}</p>
//           </div>
//           <p>
//             Appointment fees:<span>  {currency}{profileData.fee}</span>
//           </p>
//           <div>
//             <p>Address</p>
//             <p>
//               {profileData.address.line1}
//               <br />
//               {profileData.address.line2},
//               </p>
//           </div>
//           <div>
//             <input type="checkbox" name='' id='' />
//             <label htmlFor="Avalable"></label>
//             <div>
//               <button>Edit</button>
//             </div>
//           </div>
//       </div>
//     </div>
//   )
// }

// export default DoctorProfile

// import React, { useContext, useEffect, useState } from "react";
// import { DoctorContext } from "../../context/DoctorContext";
// import { AppContext } from "../../context/AppContext";

// const DoctorProfile = () => {

//   const { dToken, profileData, getProfileData, updateProfile } = useContext(DoctorContext);
//   const { currency } = useContext(AppContext);

//   const [isEdit, setIsEdit] = useState(false);
//   const [fees, setFees] = useState("");
//   const [address1, setAddress1] = useState("");
//   const [address2, setAddress2] = useState("");
//   const [available, setAvailable] = useState(false);

//   // Load profile
//   useEffect(() => {
//     if (dToken) {
//       getProfileData();
//     }
//   }, [dToken]);

//   // Fill form when profile loads
//   useEffect(() => {
//     if (profileData) {
//       setFees(profileData.fees);
//       setAddress1(profileData.address?.line1);
//       setAddress2(profileData.address?.line2);
//       setAvailable(profileData.available);
//     }
//   }, [profileData]);

//   const updateData ={
//     adderess: profileData.address,
//     fees: profileData.fees,
//     available: profileData.available
//   }
//   const {data} = await axios.post(
//     backendUrl + "/api/doctor/update-profile",
//     updateData,
//     { headers: { Authorization: `Bearer ${dToken}` } }
//   );
//   if (data.success) {
//       toast.success(data.message);
//       getProfileData();
//     } else {
//       toast.error(data.message);
//     }
//   } catch (error) {
//     console.log(error);
//     toast.error(error.message);
//   }


//   // Save profile
//   const handleUpdate = () => {
//     updateProfile({
//       fees,
//       available,
//       address: { line1: address1, line2: address2 }
      
//     });
//     setIsEdit(false);
//   };

//   if (!profileData) return <p className="m-5">Loading Profile...</p>;

//   return (
//     <div className="m-5">

//       <img className="w-40 rounded bg-[#5F6FFF] " src={profileData.image} alt="" />

//       <p className="text-2xl font-semibold mt-3">{profileData.name}</p>
//       <p>{profileData.degree} - {profileData.speciality}</p>
//       <button className="bg-[#5F6FFF] text-white px-3 py-1 rounded mt-2">
//         {profileData.experience}
//       </button>

//       <div className="mt-4">
//         <p className="font-semibold">About</p>
//         <p>{profileData.about}</p>
//       </div>

//       {/* Fees */}
//       <div className="mt-4">
//         <p className="font-semibold">Appointment Fees</p>
//         {isEdit ? (
//           <input
//             className="border p-1"
//             value={fees}
//             onChange={(e) => setFees(e.target.value)}
//           />
//         ) : (
//           <p>{currency}{profileData.fees}</p>
//         )}
//       </div>

//       {/* Address */}
//       <div className="mt-4">
//         <p className="font-semibold">Address</p>
//         {isEdit ? (
//           <>
//             <input
//               className="border p-1 block my-1"
//               value={address1}
//               onChange={(e) => setAddress1(e.target.value)}
//             />
//             <input
//               className="border p-1 block"
//               value={address2}
//               onChange={(e) => setAddress2(e.target.value)}
//             />
//           </>
//         ) : (
//           <p>{profileData.address?.line1}<br />{profileData.address?.line2}</p>
//         )}
//       </div>

//       {/* Availability */}
//       <div className="mt-4 flex items-center gap-2">
//         <input
//           type="checkbox"
//           checked={available}
//           disabled={!isEdit}
//           onChange={() => setAvailable(!available)}
//         />
//         <label>Available</label>
//       </div>

//       {/* Buttons */}
//       <div className="mt-5">
//         {isEdit ? (
//           <button
//             onClick={UpdateData}
//             className="bg-green-500 text-white px-4 py-2 rounded"
//           >
//             Save
//           </button>
//         ) : (
//           <button
//             onClick={() => setIsEdit(true)}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>

//     </div>
//   );
// };

// export default DoctorProfile;




// import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { DoctorContext } from "../../context/DoctorContext";
// import { AppContext } from "../../context/AppContext";

// const DoctorProfile = () => {

//   const { dToken, profileData, getProfileData } = useContext(DoctorContext);
//   const { currency, backendUrl } = useContext(AppContext);

//   const [isEdit, setIsEdit] = useState(false);
//   const [fees, setFees] = useState("");
//   const [address1, setAddress1] = useState("");
//   const [address2, setAddress2] = useState("");
//   const [available, setAvailable] = useState(false);

//   // Load profile
//   useEffect(() => {
//     if (dToken) {
//       getProfileData();
//     }
//   }, [dToken]);

//   // Fill fields when profile loads
//   useEffect(() => {
//     if (profileData) {
//       setFees(profileData.fees);
//       setAddress1(profileData.address?.line1);
//       setAddress2(profileData.address?.line2);
//       setAvailable(profileData.available);
//     }
//   }, [profileData]);

//   // ⭐ UPDATE PROFILE API CALL
//   const updateDoctorProfile = async () => {
//     try {
//       const updateData = {
//         fees,
//         available,
//         address: {
//           line1: address1,
//           line2: address2,
//         },
//       };

//       const { data } = await axios.post(
//         backendUrl + "/api/doctor/update-profile",
//         updateData,
//         { headers: { Authorization: `Bearer ${dToken}` } }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         getProfileData(); // refresh profile
//         setIsEdit(false);
//       } else {
//         toast.error(data.message);
//       }

//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   if (!profileData) return <p className="m-5">Loading Profile...</p>;

//   return (
//     <div className="m-5">

//       <img className="w-40 rounded bg-[#5F6FFF]" src={profileData.image} alt="" />

//       <p className="text-2xl font-semibold mt-3">{profileData.name}</p>
//       <p>{profileData.degree} - {profileData.speciality}</p>

//       <button className="bg-[#5F6FFF] text-white px-3 py-1 rounded mt-2">
//         {profileData.experience}
//       </button>

//       <div className="mt-4">
//         <p className="font-semibold">About</p>
//         <p>{profileData.about}</p>
//       </div>

//       {/* Fees */}
//       <div className="mt-4">
//         <p className="font-semibold">Appointment Fees</p>
//         {isEdit ? (
//           <input
//             className="border p-1"
//             value={fees}
//             onChange={(e) => setFees(e.target.value)}
//           />
//         ) : (
//           <p>{currency}{profileData.fees}</p>
//         )}
//       </div>

//       {/* Address */}
//       <div className="mt-4">
//         <p className="font-semibold">Address</p>
//         {isEdit ? (
//           <>
//             <input
//               className="border p-1 block my-1"
//               value={address1}
//               onChange={(e) => setAddress1(e.target.value)}
//             />
//             <input
//               className="border p-1 block"
//               value={address2}
//               onChange={(e) => setAddress2(e.target.value)}
//             />
//           </>
//         ) : (
//           <p>
//             {profileData.address?.line1} <br />
//             {profileData.address?.line2}
//           </p>
//         )}
//       </div>

//       {/* Availability */}
//       <div className="mt-4 flex items-center gap-2">
//         <input
//           type="checkbox"
//           checked={available}
//           disabled={!isEdit}
//           onChange={() => setAvailable(!available)}
//         />
//         <label>Available</label>
//       </div>

//       {/* Buttons */}
//       <div className="mt-5">
//         {isEdit ? (
//           <button
//             onClick={updateDoctorProfile}
//             className="bg-green-500 text-white px-4 py-2 rounded"
//           >
//             Save
//           </button>
//         ) : (
//           <button
//             onClick={() => setIsEdit(true)}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>

//     </div>
//   );
// };

// export default DoctorProfile;




import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const DoctorProfile = () => {

  const { dToken, profileData, getProfileData,backendUrl } = useContext(DoctorContext);
  const { currency,  } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [fees, setFees] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [available, setAvailable] = useState(false);

  // Load profile
  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  // Fill fields when profile loads
  useEffect(() => {
    if (profileData) {
      setFees(profileData.fees);
      setAddress1(profileData.address?.line1);
      setAddress2(profileData.address?.line2);
      setAvailable(profileData.available);
    }
  }, [profileData]);

  // ⭐ UPDATE PROFILE API CALL
  const updateDoctorProfile = async () => {
    try {
      const updateData = {
        fees,
        available,
        address: {
          line1: address1,
          line2: address2,
        },
      };

      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        updateData,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getProfileData(); // refresh profile
        setIsEdit(false);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  if (!profileData) return <p className="m-5">Loading Profile...</p>;

  return (
    <div className="m-5">

      <img className="w-40 rounded bg-[#5F6FFF]" src={profileData.image} alt="" />

      <p className="text-2xl font-semibold mt-3">{profileData.name}</p>
      <p>{profileData.degree} - {profileData.speciality}</p>

      <button className="bg-[#5F6FFF] text-white px-3 py-1 rounded mt-2">
        {profileData.experience}
      </button>

      <div className="mt-4">
        <p className="font-semibold">About</p>
        <p>{profileData.about}</p>
      </div>

      {/* Fees */}
      <div className="mt-4">
        <p className="font-semibold">Appointment Fees</p>
        {isEdit ? (
          <input
            className="border p-1"
            value={fees}
            onChange={(e) => setFees(e.target.value)}
          />
        ) : (
          <p>{currency}{profileData.fees}</p>
        )}
      </div>

      {/* Address */}
      <div className="mt-4">
        <p className="font-semibold">Address</p>
        {isEdit ? (
          <>
            <input
              className="border p-1 block my-1"
              value={address1}
              onChange={(e) => setAddress1(e.target.value)}
            />
            <input
              className="border p-1 block"
              value={address2}
              onChange={(e) => setAddress2(e.target.value)}
            />
          </>
        ) : (
          <p>
            {profileData.address?.line1} <br />
            {profileData.address?.line2}
          </p>
        )}
      </div>

      {/* Availability */}
      <div className="mt-4 flex items-center gap-2">
        <input
          type="checkbox"
          checked={available}
          disabled={!isEdit}
          onChange={() => setAvailable(!available)}
        />
        <label>Available</label>
      </div>

      {/* Buttons */}
      <div className="mt-5">
        {isEdit ? (
          <button
            onClick={updateDoctorProfile}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEdit(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Edit Profile
          </button>
        )}
      </div>

    </div>
  );
};

export default DoctorProfile;
