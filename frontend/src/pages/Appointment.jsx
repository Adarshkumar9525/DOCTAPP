// import React, { useContext, useEffect, useState } from "react";
// import { AppContext } from "../context/AppContext";
// import { useParams, useNavigate } from "react-router-dom";
// import { assets } from "../assets/assets";
// import RelatedDoctors from "../components/RelatedDoctors";
// import { toast } from "react-toastify";
// import axios from "axios";

// const Appointment = () => {
//   const { docId } = useParams();
//   const navigate = useNavigate();

//   const {
//     doctors,
//     currencySymbol,
//     backendURL,
//     token,
//     getDoctorsData,
//   } = useContext(AppContext);

//   const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

//   const [docInfo, setDocInfo] = useState(null);
//   const [docSlots, setDocSlots] = useState([]);
//   const [slotIndex, setSlotIndex] = useState(0);
//   const [slotTime, setSlotTime] = useState("");

//   /* =========================
//      FETCH DOCTOR INFO
//   ========================= */
//   const fetchDocInfo = () => {
//     const info = doctors.find((doc) => doc._id === docId);
//     setDocInfo(info);
//   };

//   /* =========================
//      GENERATE AVAILABLE SLOTS
//   ========================= */
//   const getAvailableSlots = () => {
//     setDocSlots([]);
//     let today = new Date();

//     for (let i = 0; i < 7; i++) {
//       let currentDate = new Date(today);
//       currentDate.setDate(today.getDate() + i);

//       let endTime = new Date(currentDate);
//       endTime.setHours(21, 0, 0, 0);

//       if (today.toDateString() === currentDate.toDateString()) {
//         currentDate.setHours(
//           currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
//         );
//         currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
//       } else {
//         currentDate.setHours(10, 0, 0, 0);
//       }

//       let timeSlots = [];

//       while (currentDate < endTime) {
//         let formattedTime = currentDate.toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         });


//         let day = currentDate.getDate();
//         let month = currentDate.getMonth() + 1;
//         let year = currentDate.getFullYear();

//         const slotDate = `${day}_${month}_${year}`;
//         const slotTime = formattedTime;
        
//         const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true;
        
//         if(isSlotAvailable) {
//           timeSlots.push({
//           datetime: new Date(currentDate),
//           time: formattedTime,
//         });
// }

        
//         currentDate.setMinutes(currentDate.getMinutes() + 30);
//       }

//       setDocSlots((prev) => [...prev, timeSlots]);
//     }
//   };

//   /* =========================
//      BOOK APPOINTMENT
//   ========================= */
//   const bookAppointment = async () => {
//     if (!token) {
//       toast.warn("Please login to book an appointment");
//       return navigate("/login");
//     }

//     if (!docSlots.length || !docSlots[slotIndex]?.length || !slotTime) {
//       return toast.error("Please select a slot");
//     }

//     try {
//       const date = docSlots[slotIndex][0].datetime;
//       const day = date.getDate();
//       const month = date.getMonth() + 1;
//       const year = date.getFullYear();

//       const slotDate = `${day}_${month}_${year}`;
//       const { data } = await axios.post(
//   `${backendURL}/api/user/book-appointment`,
//   {
//     docId,
//     slotDate,
//     slotTime,
//   },
//   {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   }
// );


//       // const { data } = await axios.post(
//       //   `${backendURL}/api/user/book-appointment`,
//       //   {
//       //     docId,
//       //     slotDate,
//       //     slotTime,
//       //   },
//       //   {
//       //     headers: { token },
//       //   }
//       //  );
// //       const { data } = await axios.post(
// //   `${backendURL}/api/user/book-appointment`,
// //   {
// //     docId,
// //     slotDate,
// //     slotTime,
// //   },
// //   {
// //     headers: {
// //       Authorization: `Bearer ${localStorage.getItem("token")}`,
// //     },
// //   }
// // );



//       if (data.success) {
//         toast.success(data.message);
//         getDoctorsData(); // Refresh doctor list to update availability
//         navigate("/my-appointments");
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message);
//     }
//   };

//   /* =========================
//      EFFECTS
//   ========================= */
//   useEffect(() => {
//     fetchDocInfo();
//   }, [doctors, docId]);

//   useEffect(() => {
//     if (docInfo) getAvailableSlots();
//   }, [docInfo]);

//   /* =========================
//      UI
//   ========================= */
//   return (
//     docInfo && (
//       <div>
//         {/* Doctor Details */}
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div>
//             <img
//               className="bg-blue-500 w-full sm:max-w-72 rounded-lg"
//               src={docInfo.image}
//               alt=""
//             />
//           </div>

//           <div className="flex-1 border border-gray-300 rounded-lg p-8 bg-white mx-2 sm:mx-0">
//             <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
//               {docInfo.name}
//               <img className="w-5" src={assets.verified_icon} alt="" />
//             </p>

//             <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
//               <p>
//                 {docInfo.degree} - {docInfo.speciality}
//               </p>
//               <button className="py-0.5 px-2 border text-xs rounded-full">
//                 {docInfo.experience}
//               </button>
//             </div>

//             <div className="mt-3">
//               <p className="flex items-center gap-1 text-sm font-medium">
//                 About <img src={assets.info_icon} alt="" />
//               </p>
//               <p className="text-sm text-gray-500 max-w-[700px] mt-1">
//                 {docInfo.about}
//               </p>
//             </div>

//             <p className="text-gray-500 font-medium mt-4">
//               Appointment fee:{" "}
//               <span className="text-gray-600">
//                 {currencySymbol}
//                 {docInfo.fee}
//               </span>
//             </p>
//           </div>
//         </div>

//         {/* Booking Slots */}
//         <div className="sm:ml-72 sm:pl-4 mt-6 font-medium text-gray-700">
//           <p>Booking slots</p>

//           <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
//             {docSlots.map((item, index) => (
//               <div
//                 key={index}
//                 onClick={() => setSlotIndex(index)}
//                 className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
//                   slotIndex === index
//                     ? "bg-blue-500 text-white"
//                     : "border border-gray-200"
//                 }`}
//               >
//                 <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
//                 <p>{item[0] && item[0].datetime.getDate()}</p>
//               </div>
//             ))}
//           </div>

//           <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
//             {docSlots[slotIndex]?.map((item, index) => (
//               <p
//                 key={index}
//                 onClick={() => setSlotTime(item.time)}
//                 className={`text-sm px-5 py-2 rounded-full cursor-pointer ${
//                   item.time === slotTime
//                     ? "bg-blue-500 text-white"
//                     : "text-gray-400 border border-gray-300"
//                 }`}
//               >
//                 {item.time.toLowerCase()}
//               </p>
//             ))}
//           </div>

//           <button
//             onClick={bookAppointment}
//             className="bg-blue-500 text-white text-sm px-14 py-3 rounded-full my-6"
//           >
//             Book an appointment
//           </button>
//         </div>

//         {/* Related Doctors */}
//         <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
//       </div>
//     )
//   );
// };

// export default Appointment;


import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useParams, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();

  // ⭐ FIX 1 → backendUrl (small L)
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  /* ================= FETCH DOCTOR ================= */
  useEffect(() => {
    const info = doctors.find((doc) => doc._id === docId);
    setDocInfo(info);
  }, [doctors, docId]);

  /* ================= GENERATE SLOTS ================= */
  const getAvailableSlots = () => {
    if (!docInfo) return;

    setDocSlots([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (today.toDateString() === currentDate.toDateString()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();

        const slotDate = `${day}_${month}_${year}`;

        // ⭐ FIX 2 → SAFE CHECK
        const bookedSlots = docInfo?.slots_booked?.[slotDate] || [];

        const isSlotAvailable = !bookedSlots.includes(formattedTime);

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  useEffect(() => {
    if (docInfo) getAvailableSlots();
  }, [docInfo]);

  /* ================= BOOK APPOINTMENT ================= */
  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Please login first");
      return navigate("/login");
    }

    if (!docSlots.length || !docSlots[slotIndex]?.length || !slotTime) {
      return toast.error("Please select a slot");
    }

    try {
      const date = docSlots[slotIndex][0].datetime;
      const slotDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;

      const { data } = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Booking failed");
      console.log(error);
    }
  };

  if (!docInfo) return null;

  /* ================= UI ================= */
  return (
    <div>
      {/* Doctor Details */}
      <div className="flex flex-col sm:flex-row gap-4">
        <img className="bg-blue-500 w-full sm:max-w-72 rounded-lg" src={docInfo.image} alt="" />

        <div className="flex-1 border rounded-lg p-8 bg-white">
          <p className="text-2xl font-medium flex items-center gap-2">
            {docInfo.name}
            <img className="w-5" src={assets.verified_icon} alt="" />
          </p>

          <p className="text-sm text-gray-600 mt-1">
            {docInfo.degree} - {docInfo.speciality}
          </p>

          <p className="mt-4 font-medium">
            Appointment fee: {currencySymbol}{docInfo.fee}
          </p>
        </div>
      </div>

      {/* Slots */}
      <div className="mt-6">
        <p>Booking slots</p>

        <div className="flex gap-3 overflow-x-scroll mt-4">
          {docSlots.map((item, index) => (
            <div
              key={index}
              onClick={() => setSlotIndex(index)}
              className={`py-6 min-w-16 rounded-full cursor-pointer text-center ${
                slotIndex === index ? "bg-blue-500 text-white" : "border"
              }`}
            >
              <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
              <p>{item[0] && item[0].datetime.getDate()}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 overflow-x-scroll mt-4">
          {docSlots[slotIndex]?.map((item, index) => (
            <p
              key={index}
              onClick={() => setSlotTime(item.time)}
              className={`px-5 py-2 rounded-full cursor-pointer ${
                item.time === slotTime ? "bg-blue-500 text-white" : "border"
              }`}
            >
              {item.time}
            </p>
          ))}
        </div>

        <button
          onClick={bookAppointment}
          className="bg-blue-500 text-white px-14 py-3 rounded-full my-6"
        >
          Book an appointment
        </button>
      </div>

      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  );
};

export default Appointment;
