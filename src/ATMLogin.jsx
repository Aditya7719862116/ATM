import React, { useState } from "react";


const ATMLogin = ({ onLogin }) => {
 const [cardNumber, setCardNumber] = useState("");
 const [pin, setPin] = useState("");
 const [error, setError] = useState("");


 const handleLogin = () => {
   if (!cardNumber || !pin) {
     setError("Please enter ATM Card Number and PIN");
     return;
   }


   if (cardNumber.length < 8) {
     setError("Invalid ATM Card Number");
     return;
   }


   if (pin.length !== 4) {
     setError("PIN must be 4 digits");
     return;
   }


   setError("");
   onLogin(); // Move to Home screen
 };


 return (
   <div className="bg-gray-900 min-h-screen flex items-center justify-center">
     <div className="bg-gray-800 w-[420px] rounded-2xl shadow-2xl p-6 border-4 border-gray-700">


       {/* ATM Screen */}
       <div className="bg-green-900 text-green-300 rounded-lg p-6 mb-6 shadow-inner">
         <h1 className="text-xl font-bold text-center mb-4">
           Insert ATM Card
         </h1>


         <div className="space-y-4">
           <input
             type="text"
             placeholder="Enter ATM Card Number"
             value={cardNumber}
             onChange={(e) => setCardNumber(e.target.value)}
             className="w-full px-3 py-2 rounded-md bg-gray-100 text-black focus:outline-none"
           />


           <input
             type="password"
             placeholder="Enter 4 Digit PIN"
             value={pin}
             maxLength={4}
             onChange={(e) => setPin(e.target.value)}
             className="w-full px-3 py-2 rounded-md bg-gray-100 text-black focus:outline-none"
           />


           {error && (
             <p className="text-red-400 text-sm text-center">{error}</p>
           )}


           <button
             onClick={handleLogin}
             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
           >
             Login
           </button>
         </div>
       </div>


       <div className="text-center text-gray-400 text-xs mt-4">
         Secure Banking System
       </div>


     </div>
   </div>
 );
};


export default ATMLogin;

