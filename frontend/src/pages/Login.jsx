// import React, { useState, useContext } from "react";
// import axios from "axios";
// import { AppContext } from "../context/AppContext.jsx";
// import { toast } from "react-toastify";

// import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";

// const Login = () => {
// const { backendURL, token, setToken } = useContext(AppContext);

//   const navigate = useNavigate();

//   const [state, setState] = useState("Sign Up");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     try {
//       if (state === "Sign Up") {
//         // ✅ SIGN UP
//         const { data } = await axios.post(
//           backendURL + "/api/user/register",
//           { name, email, password }
//         );

//         if (data.success) {
//           localStorage.setItem("token", data.token);
//           setToken(data.token);
//           toast.success("Account created successfully");
//         } else {
//           toast.error(data.message);
//         }

//       } else {
//         // ✅ LOGIN
//         const { data } = await axios.post(
//           backendURL + "/api/user/login",
//           { email, password }
//         );

//         if (data.success) {
//           localStorage.setItem("token", data.token);
//           setToken(data.token);
//           toast.success("Login successful");
//         } else {
//           toast.error(data.message);
//         }
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };
//   useEffect(() => {
//     if(token){
//       navigate('/')
//     }
//     }, [token]);

//   return (
//     <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
//       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-sm shadow-lg">

//         <p className="text-2xl font-semibold">
//           {state === "Sign Up" ? "Create Account" : "Login"}
//         </p>

//         <p>
//           Please {state === "Sign Up" ? "sign up" : "log in"} to book appointments
//         </p>

//         {/* NAME */}
//         {state === "Sign Up" && (
//           <div className="w-full">
//             <p>Full Name</p>
//             <input
//               className="border border-zinc-300 rounded w-full p-2 mt-2"
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>
//         )}

//         {/* EMAIL */}
//         <div className="w-full">
//           <p>Email</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-2"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>

//         {/* PASSWORD */}
//         <div className="w-full">
//           <p>Password</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-2"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>

//         <button className="bg-[#3B82F6] text-white w-full py-2 rounded-md text-base">
//           {state === "Sign Up" ? "Create Account" : "Login"}
//         </button>

//         {state === "Sign Up" ? (
//           <p>
//             Already have an account?{" "}
//             <span
//               onClick={() => setState("Login")}
//               className="text-[#3B82F6] underline cursor-pointer"
//             >
//               Login here
//             </span>
//           </p>
//         ) : (
//           <p>
//             Don&apos;t have an account?{" "}
//             <span
//               onClick={() => setState("Sign Up")}
//               className="text-[#3B82F6] underline cursor-pointer"
//             >
//               Click here
//             </span>
//           </p>
//         )}
//       </div>
//     </form>
//   );
// };

// export default Login;



// import React, { useState, useContext, useEffect } from "react";
// import axios from "axios";
// import { AppContext } from "../context/AppContext.jsx";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const { backendURL, token, setToken } = useContext(AppContext);
//   const navigate = useNavigate();

//   const [authMode, setAuthMode] = useState("Sign Up");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     try {
//       let data;

//       if (authMode === "Sign Up") {
//         // 🔐 SIGN UP
//         const response = await axios.post(
//           `${backendURL}/api/user/register`,
//           { name, email, password }
//         );
//         data = response.data;
//       } else {
//         // 🔐 LOGIN
//         const response = await axios.post(
//           `${backendURL}/api/user/login`,
//           { email, password }
//         );
//         data = response.data;
//       }

//       if (data.success) {
//         localStorage.setItem("token", data.token);
//         setToken(data.token);

//         // clear inputs
//         setName("");
//         setEmail("");
//         setPassword("");

//         toast.success(
//           authMode === "Sign Up"
//             ? "Account created successfully"
//             : "Login successful"
//         );
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Something went wrong"
//       );
//     }
//   };

//   // 🚀 Redirect after login
//   useEffect(() => {
//     if (token) {
//       navigate("/");
//     }
//   }, [token, navigate]);

//   return (
//     <form
//       onSubmit={onSubmitHandler}
//       className="min-h-[80vh] flex items-center"
//     >
//       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-sm shadow-lg">

//         <p className="text-2xl font-semibold">
//           {authMode === "Sign Up" ? "Create Account" : "Login"}
//         </p>

//         <p>
//           Please {authMode === "Sign Up" ? "sign up" : "log in"} to continue
//         </p>

//         {/* NAME */}
//         {authMode === "Sign Up" && (
//           <div className="w-full">
//             <p>Full Name</p>
//             <input
//               className="border border-zinc-300 rounded w-full p-2 mt-2"
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>
//         )}

//         {/* EMAIL */}
//         <div className="w-full">
//           <p>Email</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-2"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>

//         {/* PASSWORD */}
//         <div className="w-full">
//           <p>Password</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-2"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>

//         <button className="bg-[#3B82F6] text-white w-full py-2 rounded-md text-base">
//           {authMode === "Sign Up" ? "Create Account" : "Login"}
//         </button>

//         {authMode === "Sign Up" ? (
//           <p>
//             Already have an account?{" "}
//             <span
//               onClick={() => setAuthMode("Login")}
//               className="text-[#3B82F6] underline cursor-pointer"
//             >
//               Login here
//             </span>
//           </p>
//         ) : (
//           <p>
//             Don&apos;t have an account?{" "}
//             <span
//               onClick={() => setAuthMode("Sign Up")}
//               className="text-[#3B82F6] underline cursor-pointer"
//             >
//               Create account
//             </span>
//           </p>
//         )}
//       </div>
//     </form>
//   );
// };

// export default Login;


// import React, { useState, useContext, useEffect } from "react";
// import axios from "axios";
// import { AppContext } from "../context/AppContext.jsx";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const {
//     backendURL,
//     token,
//     setToken,
//     loadUserProfileData,
//   } = useContext(AppContext);

//   const navigate = useNavigate();

//   const [authMode, setAuthMode] = useState("Sign Up");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   /* =========================
//      SUBMIT HANDLER
//   ========================= */
//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     try {
//       let data;

//       if (authMode === "Sign Up") {
//         // REGISTER API
//         const response = await axios.post(
//           `${backendURL}/api/user/register`,
//           { name, email, password }
//         );
//         data = response.data;
//       } else {
//         // LOGIN API
//         const response = await axios.post(
//           `${backendURL}/api/user/login`,
//           { email, password }
//         );
//         data = response.data;
//       }

//       if (data.success) {
//         // ⭐ SAVE TOKEN
//         localStorage.setItem("token", data.token);
//         setToken(data.token);

//         // ⭐ LOAD USER PROFILE IMMEDIATELY
//         await loadUserProfileData();

//         // CLEAR INPUTS
//         setName("");
//         setEmail("");
//         setPassword("");

//         toast.success(
//           authMode === "Sign Up"
//             ? "Account created successfully"
//             : "Login successful"
//         );

//         // REDIRECT HOME
//         navigate("/");
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Something went wrong"
//       );
//     }
//   };

//   /* =========================
//      AUTO REDIRECT IF LOGGED IN
//   ========================= */
//   useEffect(() => {
//     if (token) navigate("/");
//   }, [token, navigate]);

//   return (
//     <form
//       onSubmit={onSubmitHandler}
//       className="min-h-[80vh] flex items-center"
//     >
//       <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-sm shadow-lg">

//         <p className="text-2xl font-semibold">
//           {authMode === "Sign Up" ? "Create Account" : "Login"}
//         </p>

//         <p>
//           Please {authMode === "Sign Up" ? "sign up" : "log in"} to continue
//         </p>

//         {authMode === "Sign Up" && (
//           <div className="w-full">
//             <p>Full Name</p>
//             <input
//               className="border border-zinc-300 rounded w-full p-2 mt-2"
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>
//         )}

//         <div className="w-full">
//           <p>Email</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-2"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>

//         <div className="w-full">
//           <p>Password</p>
//           <input
//             className="border border-zinc-300 rounded w-full p-2 mt-2"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>

//         <button className="bg-[#3B82F6] text-white w-full py-2 rounded-md text-base">
//           {authMode === "Sign Up" ? "Create Account" : "Login"}
//         </button>

//         {authMode === "Sign Up" ? (
//           <p>
//             Already have an account?{" "}
//             <span
//               onClick={() => setAuthMode("Login")}
//               className="text-[#3B82F6] underline cursor-pointer"
//             >
//               Login here
//             </span>
//           </p>
//         ) : (
//           <p>
//             Don&apos;t have an account?{" "}
//             <span
//               onClick={() => setAuthMode("Sign Up")}
//               className="text-[#3B82F6] underline cursor-pointer"
//             >
//               Create account
//             </span>
//           </p>
//         )}
//       </div>
//     </form>
//   );
// };

// export default Login;



import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext.jsx";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  // ⭐ FIXED: backendUrl (not backendURL)
  const {
    backendUrl,
    token,
    setToken,
    loadUserProfileData,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const [authMode, setAuthMode] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* =========================
     SUBMIT HANDLER
  ========================= */
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      let data;

      if (authMode === "Sign Up") {
        // REGISTER API
        const response = await axios.post(
          `${backendUrl}/api/user/register`,
          { name, email, password }
        );
        data = response.data;
      } else {
        // LOGIN API
        const response = await axios.post(
          `${backendUrl}/api/user/login`,
          { email, password }
        );
        data = response.data;
      }

      if (data.success) {
        // ⭐ SAVE TOKEN
        localStorage.setItem("token", data.token);
        setToken(data.token);

        // ⭐ LOAD USER PROFILE IMMEDIATELY
        await loadUserProfileData();

        // CLEAR INPUTS
        setName("");
        setEmail("");
        setPassword("");

        toast.success(
          authMode === "Sign Up"
            ? "Account created successfully"
            : "Login successful"
        );

        // REDIRECT HOME
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  /* =========================
     AUTO REDIRECT IF LOGGED IN
  ========================= */
  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-[80vh] flex items-center"
    >
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-sm shadow-lg">

        <p className="text-2xl font-semibold">
          {authMode === "Sign Up" ? "Create Account" : "Login"}
        </p>

        <p>
          Please {authMode === "Sign Up" ? "sign up" : "log in"} to continue
        </p>

        {authMode === "Sign Up" && (
          <div className="w-full">
            <p>Full Name</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-2"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-2"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-2"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="bg-[#3B82F6] text-white w-full py-2 rounded-md text-base">
          {authMode === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {authMode === "Sign Up" ? (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => setAuthMode("Login")}
              className="text-[#3B82F6] underline cursor-pointer"
            >
              Login here
            </span>
          </p>
        ) : (
          <p>
            Don&apos;t have an account?{" "}
            <span
              onClick={() => setAuthMode("Sign Up")}
              className="text-[#3B82F6] underline cursor-pointer"
            >
              Create account
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
