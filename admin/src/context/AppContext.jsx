// import { createContext } from "react";

// export const AppContext = createContext();

// const AppContextProvider = ({ props }) => {
//     const currency = "₹";
// const calculateAge = (dob) =>{
//     const today = new Date();
//     const birthDate = new Date(dob);
//     let age = today.getFullYear() - birthDate.getFullYear();
//     return age;
// } 
// const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// const slotDataFormat = (slotDate) => {
//     const dateArray = slotDate.split("-");
//     return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2];
// }

// const value ={
//     calculateAge,
//     slotDataFormat,
//     currency
// }
// return (
//     <AppContext.Provider value={value}>{props.children} </AppContext.Provider>
// )

// }

// export default AppContextProvider;



import { createContext } from "react";

export const AppContext = createContext();

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const AppContextProvider = ({ children }) => {

  const currency = "₹";

  const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    return age;
  };

  const months = ["","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2];
  };

  const value = {
    calculateAge,
    slotDateFormat,
    currency,backendUrl
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
