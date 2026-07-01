

// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";
// import axios from "axios";
//   import {useNavigate} from "react-router-dom"

// const MyAppointment = () => {

//   const { backendUrl, token, getDoctorsData } = useContext(AppContext);
//   const [appointments, setAppointments] = useState([]);

//   const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
//   const navigate = useNavigate()
//   const slotDataFormat = (slotDate) => {
//     const dateArray = slotDate.split("_");
//     return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2];
//   };

//   // =============================
//   // GET APPOINTMENTS
//   // =============================
//   const getAppointments = async () => {
//     try {

//       if (!backendUrl) {
//         toast.error("Backend URL missing (.env issue)");
//         return;
//       }

//       if (!token) {
//         toast.error("User not logged in");
//         return;
//       }

//       const { data } = await axios.get(
//         `${backendUrl}/api/user/appointments`,
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (data.success) {
//         setAppointments(data.appointments.reverse());
//       } else {
//         toast.error(data.message);
//       }

//     } catch (error) {
//       console.log("Appointments error:", error.response?.data || error.message);
//       toast.error(error.response?.data?.message || "Failed to load appointments");
//     }
//   };

//   // =============================
//   // CANCEL APPOINTMENT
//   // =============================
//   const cancelAppointment = async (appointmentId) => {
//     try {

//       const { data } = await axios.post(
//         `${backendUrl}/api/user/cancel-appointment`,
//         { appointmentId },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         getAppointments();
//         getDoctorsData();
//       } else {
//         toast.error(data.message);
//       }

//     } catch (error) {
//       console.log("Cancel error:", error.response?.data || error.message);
//       toast.error(error.response?.data?.message || "Cancel failed");
//     }
//   };

//   // =============================
//   // RAZORPAY PAYMENT
//   // =============================

// const initpay = (order)=>{
//   const options ={
// key:import.meta.env.VITE_RAZORPAY_KEY_ID,
// amount: order.amount,
// currency:order.currency,
// name:'Appointment Payment',
// order_id:order.id,
// receipt:order.receipt,
// // handler:async(response)=>{
// //   console.log(response)
// //   try{
// //     const {data}= await axios.post(
// //       backendUrl + '/api/user/verifyRazorpay',
// //       { response },
// //       {
// //         headers: { Authorization: `Bearer ${token}` },
// //       }
// //     )
// //     if(data.success){
// //       getAppointments()
// //       navigate('/my-appointments')
// //     }
// //   }catch(error){
// //   console.log(error)
// //   toast.error(error.message)
// //   }
// // }

// handler: async (response) => {
//   try {
//     const { data } = await axios.post(
//       backendUrl + "/api/user/verifyRazorpay",
//       {
//         appointmentId: appointments,
//         razorpay_payment_id: response.razorpay_payment_id,
//         razorpay_order_id: response.razorpay_order_id,
//         razorpay_signature: response.razorpay_signature,
//       },
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     );

//     if (data.success) {
//       toast.success("Payment Successful 🎉");
//       getAppointments();
//       navigate("/my-appointments");
//     } else {
//       toast.error("Payment verification failed");
//     }
//   } catch (error) {
//     console.log(error);
//     toast.error("Payment verification failed");
//   }
// }


//   }
//   const rzp = new window.Razorpay(options)
//   rzp.open()

// }

//   // const appointmentRozerpay = async (appointmentId) => {
//   //   try{
//   //     const {data}= await axios.post(
//   //       backendUrl + '/api/user/payment-razorpay',
//   //       { appointmentId },
//   //       {
//   //         headers: { Authorization: `Bearer ${token}` },
//   //       }
//   //     )

//   //     if (data.success){
      
//   //       initpay(data.order)
//   //     }else{
//   //       toast.error(data.message)
//   //     }

//   //   }catch(error){
//   //     console.log("Payment error:", error.response?.data || error.message);
//   //     toast.error(error.response?.data?.message || "Payment failed");
//   //   }
//   // }

//   const appointmentRozerpay = async (appointmentId) => {
//   try{
//     const {data}= await axios.post(
//       backendUrl + '/api/user/payment-razorpay',
//       { appointmentId },
//       {
//         headers: { Authorization: `Bearer ${token}` },
//       }
//     )

//     if (data.success){
//       initpay(data.order, appointmentId)   // ⭐⭐⭐
//     }else{
//       toast.error(data.message)
//     }

//   }catch(error){
//     console.log("Payment error:", error.response?.data || error.message);
//     toast.error(error.response?.data?.message || "Payment failed");
//   }
// }

//   useEffect(() => {
//     if (token && backendUrl) {
//       getAppointments();
//     }
//   }, [token, backendUrl]);

//   return (
//     <div>
//       <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
//         My Appointment
//       </p>

//       {appointments.length === 0 && (
//         <p className="mt-6 text-gray-500">No appointments found</p>
//       )}

//       {appointments.map((item, index) => (
//         <div
//           className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-6 border-b"
//           key={index}
//         >
//           <div>
//             <img className="w-32 bg-indigo-50" src={item.docData.image} alt="" />
//           </div>

//           <div className="flex-1 text-sm text-zinc-600">
//             <p className="text-neutral-800 font-semibold">{item.docData.name}</p>
//             <p>{item.docData.speciality}</p>

//             <p className="text-zinc-700 font-medium mt-1">Address</p>
//             <p className="text-xs">{item.docData.address.line1}</p>
//             <p className="text-xs">{item.docData.address.line2}</p>

//             <p className="text-xs mt-1">
//               <span className="text-sm text-neutral">Date & Time </span>
//               {slotDataFormat(item.slotDate)} | {item.slotTime}
//             </p>
//           </div>

//           <div className="flex flex-col gap-2 justify-end">
//             {!item.cancelled && item.payment && (
//   <button className="sm:min-w-48 py-2 border rounded text-green-600 bg-green-50">
//     Paid ✔
//   </button>
// )}

//             {!item.cancelled && !item.payment &&(
//               <button 
//                 onClick={()=>appointmentRozerpay(item._id)}
//                 className="text-sm text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-[#2563EB] hover:text-white transition-all duration-300">
//                 Pay Online
//               </button>
//             )}
            
//             {!item.cancelled && (
//               <button 
//                 onClick={() => cancelAppointment(item._id)}
//                 className="text-sm text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300"
//               >
//                 Cancel Appointment
//               </button>
//             )}

//             {item.cancelled && (
//               <button className="text-sm text-red-600 font-semibold sm:min-w-48 py-2 border rounded">
//                 Appointment Cancelled
//               </button>
//             )}
            
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MyAppointment;











// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const MyAppointment = () => {

//   const { backendUrl, token, getDoctorsData } = useContext(AppContext);
//   const [appointments, setAppointments] = useState([]);
//   const navigate = useNavigate();

//   const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

//   const slotDataFormat = (slotDate) => {
//     const dateArray = slotDate.split("_");
//     return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2];
//   };

//   // ============================= GET APPOINTMENTS =============================
//   const getAppointments = async () => {
//     try {
//       if (!backendUrl) return toast.error("Backend URL missing");
//       if (!token) return toast.error("User not logged in");

//       const { data } = await axios.get(
//         `${backendUrl}/api/user/appointments`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (data.success) setAppointments(data.appointments.reverse());
//       else toast.error(data.message);

//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to load appointments");
//     }
//   };

//   // ============================= CANCEL APPOINTMENT =============================
//   const cancelAppointment = async (appointmentId) => {
//     try {
//       const { data } = await axios.post(
//         `${backendUrl}/api/user/cancel-appointment`,
//         { appointmentId },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (data.success) {
//         toast.success(data.message);
//         getAppointments();
//         getDoctorsData();
//       } else toast.error(data.message);

//     } catch (error) {
//       toast.error(error.response?.data?.message || "Cancel failed");
//     }
//   };

//   // ============================= RAZORPAY PAYMENT =============================
//   const initpay = (order, appointmentId) => {
//     const options = {
//       key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//       amount: order.amount,
//       currency: order.currency,
//       name: "Appointment Payment",
//       order_id: order.id,
//       receipt: order.receipt,

//       handler: async (response) => {
//         try {
//           const { data } = await axios.post(
//             backendUrl + "/api/user/verifyRazorpay",
//             {
//               appointmentId: appointmentId,
//               razorpay_payment_id: response.razorpay_payment_id,
//               razorpay_order_id: response.razorpay_order_id,
//               razorpay_signature: response.razorpay_signature,
//             },
//             { headers: { Authorization: `Bearer ${token}` } }
//           );

//           if (data.success) {
//             toast.success("Payment Successful 🎉");
//             getAppointments();
//             navigate("/my-appointments");
//           } else toast.error("Payment verification failed");

//         } catch (error) {
//           toast.error("Payment verification failed");
//         }
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   const appointmentRozerpay = async (appointmentId) => {
//     try {
//       const { data } = await axios.post(
//         backendUrl + "/api/user/payment-razorpay",
//         { appointmentId },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       if (data.success) initpay(data.order, appointmentId);
//       else toast.error(data.message);

//     } catch (error) {
//       toast.error(error.response?.data?.message || "Payment failed");
//     }
//   };

//   useEffect(() => {
//     if (token && backendUrl) getAppointments();
//   }, [token, backendUrl]);

//   // ============================= UI (UNCHANGED) =============================
//   return (
//     <div>
//       <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
//         My Appointment
//       </p>

//       {appointments.length === 0 && (
//         <p className="mt-6 text-gray-500">No appointments found</p>
//       )}

//       {appointments.map((item, index) => (
//         <div className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-6 border-b" key={index}>
//           <div>
//             <img className="w-32 bg-indigo-50" src={item.docData.image} alt="" />
//           </div>

//           <div className="flex-1 text-sm text-zinc-600">
//             <p className="text-neutral-800 font-semibold">{item.docData.name}</p>
//             <p>{item.docData.speciality}</p>
//             <p className="text-zinc-700 font-medium mt-1">Address</p>
//             <p className="text-xs">{item.docData.address.line1}</p>
//             <p className="text-xs">{item.docData.address.line2}</p>
//             <p className="text-xs mt-1">
//               <span className="text-sm text-neutral">Date & Time </span>
//               {slotDataFormat(item.slotDate)} | {item.slotTime}
//             </p>
//           </div>

//           <div className="flex flex-col gap-2 justify-end">
//             {!item.cancelled && item.payment && (
//               <button className="sm:min-w-48 py-2 border rounded text-green-600 bg-green-50">
//                 Paid ✔
//               </button>
//             )}

//             {!item.cancelled && !item.payment && (
//               <button
//                 onClick={() => appointmentRozerpay(item._id)}
//                 className="text-sm text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-[#2563EB] hover:text-white transition-all duration-300">
//                 Pay Online
//               </button>
//             )}

//             {!item.cancelled && (
//               <button
//                 onClick={() => cancelAppointment(item._id)}
//                 className="text-sm text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300">
//                 Cancel Appointment
//               </button>
//             )}

//             {item.cancelled && (
//               <button className="text-sm text-red-600 font-semibold sm:min-w-48 py-2 border rounded">
//                 Appointment Cancelled
//               </button>
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default MyAppointment;



import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const MyAppointment = () => {

  const { backendUrl, token, getDoctorsData } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const slotDataFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2];
  };

  /* ================= GET APPOINTMENTS ================= */
  const getAppointments = async () => {
    try {
      console.log("👉 Calling appointments API...");
      console.log("Token:", token);
      console.log("URL:", backendUrl + "/api/user/appointments");

      const { data } = await axios.get(
        `${backendUrl}/api/user/appointments`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("🔥 FULL API RESPONSE:", data);
      console.log("🔥 APPOINTMENTS ARRAY:", data.appointments);

      if (data.success) {
        setAppointments(data.appointments.reverse());
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log("❌ API ERROR:", error);
      toast.error(error.response?.data?.message || "Failed to load appointments");
    }
  };

  /* ================= CANCEL APPOINTMENT ================= */
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getAppointments();
        getDoctorsData();
      } else toast.error(data.message);

    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed");
    }
  };

  /* ================= RAZORPAY POPUP ================= */
  const initpay = (order, appointmentId) => {

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Prescripto",
      description: "Doctor Appointment Payment",
      order_id: order.id,
      receipt: order.receipt,

      handler: async (response) => {
        try {
          console.log("💳 Payment success response:", response);

          const { data } = await axios.post(
            backendUrl + "/api/user/verifyRazorpay",
            {
              appointmentId,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            },
            { headers: { Authorization: `Bearer ${token}` } }
          );

          console.log("✅ Verify response:", data);

          if (data.success) {
            toast.success("Payment Successful 🎉");
            getAppointments();
            navigate("/my-appointments");
          } else toast.error("Payment verification failed");

        } catch (error) {
          console.log(error);
          toast.error("Payment verification failed");
        }
      },

      theme: { color: "#2563EB" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  /* ================= CREATE ORDER ================= */
  const appointmentRozerpay = async (appointmentId) => {
    try {
      console.log("💰 Creating Razorpay order...");

      const { data } = await axios.post(
        backendUrl + "/api/user/payment-razorpay",
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("🧾 Order response:", data);

      if (data.success) initpay(data.order, appointmentId);
      else toast.error(data.message);

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Payment failed");
    }
  };

  /* ================= LOAD ON PAGE OPEN ================= */
  useEffect(() => {
    if (token && backendUrl) getAppointments();
  }, [token, backendUrl]);

  /* ================= UI ================= */
  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
        My Appointment
      </p>

      {appointments.length === 0 && (
        <p className="mt-6 text-gray-500">No appointments found</p>
      )}

      {appointments.map((item, index) => (
        <div className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-6 border-b" key={index}>
          <img className="w-32 bg-indigo-50" src={item.docData.image} alt="" />

          <div className="flex-1 text-sm text-zinc-600">
            <p className="text-neutral-800 font-semibold">{item.docData.name}</p>
            <p>{item.docData.speciality}</p>
            <p className="text-xs mt-1">
              Date & Time: {slotDataFormat(item.slotDate)} | {item.slotTime}
            </p>
          </div>

          <div className="flex flex-col gap-2 justify-end">

            {!item.cancelled && item.payment && (
              <button className="py-2 border rounded text-green-600 bg-green-50">
                Paid ✔
              </button>
            )}

            {!item.cancelled && !item.payment && (
              <button
                onClick={() => appointmentRozerpay(item._id)}
                className="py-2 border rounded hover:bg-blue-600 hover:text-white">
                Pay Online
              </button>
            )}

            {!item.cancelled && (
              <button
                onClick={() => cancelAppointment(item._id)}
                className="py-2 border rounded hover:bg-red-600 hover:text-white">
                Cancel Appointment
              </button>
            )}

            {item.cancelled && (
              <button className="py-2 border rounded text-red-600">
                Appointment Cancelled
              </button>
            )}

          </div>
        </div>
      ))}
    </div>
  );
};

export default MyAppointment;
