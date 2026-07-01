


// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { assets } from "../assets/assets";

// const MyProfile = () => {
//   const { userData, token, backendURL, loadUserProfileData } =
//     useContext(AppContext);

//   const [isEdit, setIsEdit] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [image, setImage] = useState(null);
//   const [previewImage, setPreviewImage] = useState(null);

//   /* =========================
//      LOAD PROFILE
//   ========================= */
//   useEffect(() => {
//     if (token) loadUserProfileData();
//   }, [token]);

//   /* =========================
//      CREATE EDIT COPY
//   ========================= */
//   useEffect(() => {
//     if (userData) {
//       setEditData({
//         ...userData,
//         address: userData.address || { line1: "", line2: "" },
//       });
//     }
//   }, [userData]);

//   /* =========================
//      IMAGE PREVIEW
//   ========================= */
//   useEffect(() => {
//     if (!image) {
//       setPreviewImage(null);
//       return;
//     }
//     const url = URL.createObjectURL(image);
//     setPreviewImage(url);
//     return () => URL.revokeObjectURL(url);
//   }, [image]);

//   /* =========================
//      UPDATE PROFILE
//   ========================= */
//   const updateUserProfile = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("name", editData.name);
//       formData.append("phone", editData.phone || "");
//       formData.append("gender", editData.gender || "");
//       formData.append("dob", editData.dob || "");
//       formData.append(
//         "address",
//         JSON.stringify(editData.address || {})
//       );

//       if (image) formData.append("image", image);

//       const { data } = await axios.post(
//         `${backendURL}/api/user/update-profile`,
//         formData,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (data.success) {
//         toast.success("Profile updated successfully");
//         await loadUserProfileData();
//         setIsEdit(false);
//         setImage(null);
//         setPreviewImage(null);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Profile update failed");
//     }
//   };

//   /* =========================
//      GUARDS
//   ========================= */
//   if (!token)
//     return (
//       <p className="text-center mt-20 text-gray-500">
//         Please login to view your profile
//       </p>
//     );

//   if (!editData)
//     return (
//       <p className="text-center mt-20 text-gray-500">
//         Loading profile...
//       </p>
//     );

//   return (
//     <div className="max-w-lg mx-auto p-6 text-sm flex flex-col gap-4">

//       {/* PROFILE IMAGE */}
//       <label className="relative mx-auto cursor-pointer">
//         <img
//           className="w-32 h-32 rounded-full object-cover"
//           src={
//             previewImage ||
//             editData.image ||
//             assets.profile_placeholder
//           }
//           alt="Profile"
//         />

//         {isEdit && (
//           <>
//             <img
//               src={assets.upload_icon}
//               className="w-8 absolute bottom-2 right-2"
//               alt="Upload"
//             />
//             <input
//               type="file"
//               hidden
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//             />
//           </>
//         )}
//       </label>

//       {/* NAME */}
//       {isEdit ? (
//         <input
//           className="text-2xl font-medium text-center border p-2 rounded"
//           value={editData.name}
//           onChange={(e) =>
//             setEditData({ ...editData, name: e.target.value })
//           }
//         />
//       ) : (
//         <h2 className="text-2xl font-semibold text-center">
//           {editData.name}
//         </h2>
//       )}

//       {/* CONTACT INFO */}
//       <div className="text-center text-gray-600 space-y-1">
//         <p>Email: {editData.email}</p>

//         {isEdit ? (
//           <input
//             className="border p-2 rounded w-full"
//             placeholder="Phone"
//             value={editData.phone || ""}
//             onChange={(e) =>
//               setEditData({ ...editData, phone: e.target.value })
//             }
//           />
//         ) : (
//           <p>Phone: {editData.phone || "Not added"}</p>
//         )}
//       </div>

//       {/* BASIC INFO */}
//       <div className="text-center text-gray-600 space-y-1">
//         {isEdit ? (
//           <>
//             <select
//               className="border p-2 rounded w-full"
//               value={editData.gender || ""}
//               onChange={(e) =>
//                 setEditData({ ...editData, gender: e.target.value })
//               }
//             >
//               <option value="">Select Gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>

//             <input
//               type="date"
//               className="border p-2 rounded w-full"
//               value={editData.dob || ""}
//               onChange={(e) =>
//                 setEditData({ ...editData, dob: e.target.value })
//               }
//             />
//           </>
//         ) : (
//           <>
//             <p>Gender: {editData.gender || "Not specified"}</p>
//             <p>DOB: {editData.dob || "Not specified"}</p>
//           </>
//         )}
//       </div>

//       {/* ADDRESS */}
//       <div className="text-center text-gray-600 space-y-1">
//         {isEdit ? (
//           <>
//             <input
//               className="border p-2 rounded w-full"
//               placeholder="Address line 1"
//               value={editData.address.line1}
//               onChange={(e) =>
//                 setEditData({
//                   ...editData,
//                   address: {
//                     ...editData.address,
//                     line1: e.target.value,
//                   },
//                 })
//               }
//             />
//             <input
//               className="border p-2 rounded w-full"
//               placeholder="Address line 2"
//               value={editData.address.line2}
//               onChange={(e) =>
//                 setEditData({
//                   ...editData,
//                   address: {
//                     ...editData.address,
//                     line2: e.target.value,
//                   },
//                 })
//               }
//             />
//           </>
//         ) : (
//           <>
//             <p>{editData.address.line1}</p>
//             <p>{editData.address.line2}</p>
//           </>
//         )}
//       </div>

//       {/* BUTTONS */}
//       <div className="flex justify-center gap-4 mt-6">
//         {isEdit ? (
//           <>
//             <button
//               onClick={updateUserProfile}
//               className="bg-blue-500 text-white px-6 py-2 rounded"
//             >
//               Save
//             </button>
//             <button
//               onClick={() => {
//                 setIsEdit(false);
//                 setEditData({
//                   ...userData,
//                   address: userData.address || {
//                     line1: "",
//                     line2: "",
//                   },
//                 });
//                 setImage(null);
//                 setPreviewImage(null);
//               }}
//               className="bg-gray-400 text-white px-6 py-2 rounded"
//             >
//               Cancel
//             </button>
//           </>
//         ) : (
//           <button
//             onClick={() => setIsEdit(true)}
//             className="bg-gray-500 text-white px-6 py-2 rounded"
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyProfile;

// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { assets } from "../assets/assets";

// const MyProfile = () => {
//   // ⭐ FIXED backendUrl (small l)
//   const { userData, token, backendUrl, loadUserProfileData } =
//     useContext(AppContext);

//   const [isEdit, setIsEdit] = useState(false);
//   const [editData, setEditData] = useState(null);
//   const [image, setImage] = useState(null);
//   const [previewImage, setPreviewImage] = useState(null);

//   /* =========================
//      LOAD PROFILE
//   ========================= */
//   useEffect(() => {
//     if (token) loadUserProfileData();
//   }, [token]);

//   /* =========================
//      CREATE EDIT COPY
//   ========================= */
//   useEffect(() => {
//     if (userData) {
//       setEditData({
//         ...userData,
//         address: userData.address || { line1: "", line2: "" },
//       });
//     }
//   }, [userData]);

//   /* =========================
//      IMAGE PREVIEW
//   ========================= */
//   useEffect(() => {
//     if (!image) {
//       setPreviewImage(null);
//       return;
//     }
//     const url = URL.createObjectURL(image);
//     setPreviewImage(url);
//     return () => URL.revokeObjectURL(url);
//   }, [image]);

//   /* =========================
//      UPDATE PROFILE API
//   ========================= */
//   const updateUserProfile = async () => {
//     try {
//       const formData = new FormData();
//       formData.append("name", editData.name);
//       formData.append("phone", editData.phone || "");
//       formData.append("gender", editData.gender || "");
//       formData.append("dob", editData.dob || "");
//       formData.append("address", JSON.stringify(editData.address || {}));

//       if (image) formData.append("image", image);

//       const { data } = await axios.post(
//         `${backendUrl}/api/user/update-profile`,
//         formData,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (data.success) {
//         toast.success("Profile updated successfully");
//         await loadUserProfileData();
//         setIsEdit(false);
//         setImage(null);
//         setPreviewImage(null);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Profile update failed");
//     }
//   };

//   /* =========================
//      GUARDS
//   ========================= */
//   if (!token)
//     return (
//       <p className="text-center mt-20 text-gray-500">
//         Please login to view your profile
//       </p>
//     );

//   if (!editData)
//     return (
//       <p className="text-center mt-20 text-gray-500">
//         Loading profile...
//       </p>
//     );

//   return (
//     <div className="max-w-lg mx-auto p-6 text-sm flex flex-col gap-4">

//       {/* PROFILE IMAGE */}
//       <label className="relative mx-auto cursor-pointer">
//         <img
//           className="w-32 h-32 rounded-full object-cover"
//           src={
//             previewImage ||
//             editData.image ||
//             assets.profile_placeholder
//           }
//           alt="Profile"
//         />

//         {isEdit && (
//           <>
//             <img
//               src={assets.upload_icon}
//               className="w-8 absolute bottom-2 right-2"
//               alt="Upload"
//             />
//             <input
//               type="file"
//               hidden
//               accept="image/*"
//               onChange={(e) => setImage(e.target.files[0])}
//             />
//           </>
//         )}
//       </label>

//       {/* NAME */}
//       {isEdit ? (
//         <input
//           className="text-2xl font-medium text-center border p-2 rounded"
//           value={editData.name}
//           onChange={(e) =>
//             setEditData({ ...editData, name: e.target.value })
//           }
//         />
//       ) : (
//         <h2 className="text-2xl font-semibold text-center">
//           {editData.name}
//         </h2>
//       )}

//       {/* EMAIL + PHONE */}
//       <div className="text-center text-gray-600 space-y-1">
//         <p>Email: {editData.email}</p>

//         {isEdit ? (
//           <input
//             className="border p-2 rounded w-full"
//             placeholder="Phone"
//             value={editData.phone || ""}
//             onChange={(e) =>
//               setEditData({ ...editData, phone: e.target.value })
//             }
//           />
//         ) : (
//           <p>Phone: {editData.phone || "Not added"}</p>
//         )}
//       </div>

//       {/* GENDER + DOB */}
//       <div className="text-center text-gray-600 space-y-1">
//         {isEdit ? (
//           <>
//             <select
//               className="border p-2 rounded w-full"
//               value={editData.gender || ""}
//               onChange={(e) =>
//                 setEditData({ ...editData, gender: e.target.value })
//               }
//             >
//               <option value="">Select Gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>

//             <input
//               type="date"
//               className="border p-2 rounded w-full"
//               value={editData.dob || ""}
//               onChange={(e) =>
//                 setEditData({ ...editData, dob: e.target.value })
//               }
//             />
//           </>
//         ) : (
//           <>
//             <p>Gender: {editData.gender || "Not specified"}</p>
//             <p>DOB: {editData.dob || "Not specified"}</p>
//           </>
//         )}
//       </div>

//       {/* ADDRESS */}
//       <div className="text-center text-gray-600 space-y-1">
//         {isEdit ? (
//           <>
//             <input
//               className="border p-2 rounded w-full"
//               placeholder="Address line 1"
//               value={editData.address.line1}
//               onChange={(e) =>
//                 setEditData({
//                   ...editData,
//                   address: { ...editData.address, line1: e.target.value },
//                 })
//               }
//             />
//             <input
//               className="border p-2 rounded w-full"
//               placeholder="Address line 2"
//               value={editData.address.line2}
//               onChange={(e) =>
//                 setEditData({
//                   ...editData,
//                   address: { ...editData.address, line2: e.target.value },
//                 })
//               }
//             />
//           </>
//         ) : (
//           <>
//             <p>{editData.address.line1}</p>
//             <p>{editData.address.line2}</p>
//           </>
//         )}
//       </div>

//       {/* BUTTONS */}
//       <div className="flex justify-center gap-4 mt-6">
//         {isEdit ? (
//           <>
//             <button
//               onClick={updateUserProfile}
//               className="bg-blue-500 text-white px-6 py-2 rounded"
//             >
//               Save
//             </button>

//             <button
//               onClick={() => {
//                 setIsEdit(false);
//                 setEditData({
//                   ...userData,
//                   address: userData.address || { line1: "", line2: "" },
//                 });
//                 setImage(null);
//                 setPreviewImage(null);
//               }}
//               className="bg-gray-400 text-white px-6 py-2 rounded"
//             >
//               Cancel
//             </button>
//           </>
//         ) : (
//           <button
//             onClick={() => setIsEdit(true)}
//             className="bg-gray-500 text-white px-6 py-2 rounded"
//           >
//             Edit Profile
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MyProfile;


import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const MyProfile = () => {
  const { userData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (token) loadUserProfileData();
  }, [token]);

  useEffect(() => {
    if (userData) {
      setEditData({
        ...userData,
        address: userData.address || { line1: "", line2: "" },
      });
    }
  }, [userData]);

  useEffect(() => {
    if (!image) return setPreviewImage(null);
    const url = URL.createObjectURL(image);
    setPreviewImage(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const updateUserProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("name", editData.name);
      formData.append("phone", editData.phone || "");
      formData.append("gender", editData.gender || "");
      formData.append("dob", editData.dob || "");
      formData.append("address", JSON.stringify(editData.address));
      if (image) formData.append("image", image);

      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Profile updated");
        loadUserProfileData();
        setIsEdit(false);
      }
    } catch (err) {
      toast.error("Update failed");
    }
  };

  if (!editData) return null;

  return (
    <div className="max-w-5xl mx-auto mt-10 px-6">

      {/* PROFILE TOP */}
      <div className="flex gap-10 items-center">
        <label className="relative cursor-pointer">
          <img
            src={previewImage || editData.image || assets.profile_placeholder}
            className="w-40 h-40 rounded-xl object-cover"
          />
          {isEdit && (
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          )}
        </label>

        {isEdit ? (
          <input
            className="text-4xl font-semibold border-b outline-none"
            value={editData.name}
            onChange={(e)=>setEditData({...editData,name:e.target.value})}
          />
        ) : (
          <h1 className="text-4xl font-semibold">{editData.name}</h1>
        )}
      </div>

      <hr className="my-8"/>

      {/* CONTACT INFO */}
      <p className="text-blue-700 underline font-medium">
        CONTACT INFORMATION
      </p>

      <div className="mt-4 space-y-4">
        <div className="flex gap-10">
          <p className="w-40 font-medium">Email id:</p>
          <p className="text-blue-600">{editData.email}</p>
        </div>

        <div className="flex gap-10">
          <p className="w-40 font-medium">Phone:</p>
          {isEdit ? (
            <input
              className="border px-2 py-1"
              value={editData.phone || ""}
              onChange={(e)=>setEditData({...editData,phone:e.target.value})}
            />
          ) : (
            <p>{editData.phone}</p>
          )}
        </div>

        <div className="flex gap-10">
          <p className="w-40 font-medium">Address:</p>
          {isEdit ? (
            <div className="flex flex-col gap-2">
              <input
                className="border px-2 py-1"
                placeholder="Line 1"
                value={editData.address.line1}
                onChange={(e)=>setEditData({...editData,address:{...editData.address,line1:e.target.value}})}
              />
              <input
                className="border px-2 py-1"
                placeholder="Line 2"
                value={editData.address.line2}
                onChange={(e)=>setEditData({...editData,address:{...editData.address,line2:e.target.value}})}
              />
            </div>
          ) : (
            <div>
              <p>{editData.address.line1}</p>
              <p>{editData.address.line2}</p>
            </div>
          )}
        </div>
      </div>

      {/* BASIC INFO */}
      <p className="text-blue-700 underline font-medium mt-10">
        BASIC INFORMATION
      </p>

      <div className="mt-4 space-y-4">
        <div className="flex gap-10">
          <p className="w-40 font-medium">Gender:</p>
          {isEdit ? (
            <select
              value={editData.gender}
              onChange={(e)=>setEditData({...editData,gender:e.target.value})}
              className="border px-2 py-1"
            >
              <option value="">Not Selected</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          ) : (
            <p>{editData.gender}</p>
          )}
        </div>

        <div className="flex gap-10">
          <p className="w-40 font-medium">Birthday:</p>
          {isEdit ? (
            <input
              type="date"
              className="border px-2 py-1"
              value={editData.dob || ""}
              onChange={(e)=>setEditData({...editData,dob:e.target.value})}
            />
          ) : (
            <p>{editData.dob}</p>
          )}
        </div>
      </div>

      {/* BUTTON */}
      <div className="mt-10">
        {isEdit ? (
          <button
            onClick={updateUserProfile}
            className="border border-blue-500 text-blue-600 px-10 py-3 rounded-full hover:bg-blue-500 hover:text-white transition"
          >
            Save information
          </button>
        ) : (
          <button
            onClick={()=>setIsEdit(true)}
            className="border border-blue-500 text-blue-600 px-10 py-3 rounded-full hover:bg-blue-500 hover:text-white transition"
          >
            Edit Profile
          </button>
        )}
      </div>

    </div>
  );
};

export default MyProfile;
