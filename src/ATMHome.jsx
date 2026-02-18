import React from "react";


const ATMHome = ({onExit}) => {


 const handleClick = (label) => {
   console.log(`${label} button clicked`);
 };


 return (
   <div className="bg-gray-800 min-h-screen flex items-center justify-center">


     {/* ATM Machine Body */}
     <div className="bg-gray-300 w-[800px] h-[550px] rounded-3xl shadow-2xl border-8 border-gray-500 relative flex items-center justify-center">


       {/* LEFT SIDE PHYSICAL BUTTONS */}
       <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col justify-between h-[320px]">


         <button
           onClick={() => handleClick("Balance Enquiry")}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => handleClick("Deposit")}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => handleClick("Mini Statement")}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


       </div>


       {/* RIGHT SIDE PHYSICAL BUTTONS */}
       <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col justify-between h-[320px]">


         <button
           onClick={() => handleClick("Cash Withdraw")}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => handleClick("PIN Change")}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => {
             handleClick("Exit");
             onExit && onExit();
           }}
           className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded shadow-inner border-2 border-red-800 active:scale-95 transition"
         ></button>


       </div>


       {/* ATM SCREEN */}
       <div className="bg-blue-900 w-[600px] h-[400px] rounded-xl shadow-inner p-10 text-white relative">


         {/* Header */}
         <div className="text-center mb-10">
           <h1 className="text-3xl font-bold">Welcome to Secure Bank</h1>
           <p className="text-sm mt-2">Please select your transaction</p>
         </div>


         {/* Left Side Options (Inside Screen) */}
         <div className="absolute left-10 top-32 space-y-10 text-lg">
           <div>Balance Enquiry</div>
           <div>Deposit</div>
           <div>Mini Statement</div>
         </div>


         {/* Right Side Options (Inside Screen) */}
         <div className="absolute right-10 top-32 space-y-10 text-lg text-right">
           <div>Cash Withdraw</div>
           <div>PIN Change</div>
           <div className="text-red-400">Exit</div>
         </div>


       </div>


     </div>


   </div>
 );
};


export default ATMHome;
