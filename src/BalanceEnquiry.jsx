import React from "react";


const BalanceEnquiry = ({ balance = 25000, onBack, onExit }) => {


 const handleClick = (label) => {
   console.log(`${label} button clicked`);
 };


 return (
   <div className="bg-gray-800 min-h-screen flex items-center justify-center">


     {/* ATM Machine Body */}
     <div className="bg-gray-300 w-[800px] h-[550px] rounded-3xl shadow-2xl border-8 border-gray-500 relative flex items-center justify-center">


       {/* LEFT SIDE BUTTONS */}
       <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col justify-between h-[320px]">
        
         <button
           onClick={() => {
             handleClick("Back");
             onBack && onBack();
           }}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <div className="w-12 h-12 bg-gray-500 rounded border-2 border-gray-600"></div>
         <div className="w-12 h-12 bg-gray-500 rounded border-2 border-gray-600"></div>


       </div>


       {/* RIGHT SIDE BUTTONS */}
       <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col justify-between h-[320px]">
        
         <div className="w-12 h-12 bg-gray-500 rounded border-2 border-gray-600"></div>
         <div className="w-12 h-12 bg-gray-500 rounded border-2 border-gray-600"></div>


         <button
           onClick={() => {
             handleClick("Exit");
             onExit && onExit();
           }}
           className="w-12 h-12 bg-red-600 hover:bg-red-700 rounded shadow-inner border-2 border-red-800 active:scale-95 transition"
         ></button>


       </div>


       {/* SCREEN */}
       <div className="bg-blue-900 w-[600px] h-[400px] rounded-xl shadow-inner p-10 text-white relative">


         {/* Header */}
         <div className="text-center mb-10">
           <h1 className="text-3xl font-bold">Balance Enquiry</h1>
         </div>


         {/* Balance Display */}
         <div className="flex flex-col items-center justify-center mt-16">
           <p className="text-xl mb-4">Your Available Balance is</p>


           <div className="bg-blue-800 px-10 py-6 rounded-lg shadow-inner text-4xl font-bold">
             ₹ {balance.toLocaleString()}
           </div>
         </div>


         {/* Inside Screen Labels */}
         <div className="absolute left-10 bottom-16 text-lg">
           <div>Back</div>
         </div>


         <div className="absolute right-10 bottom-16 text-lg text-red-400">
           <div>Exit</div>
         </div>


       </div>


     </div>


   </div>
 );
};


export default BalanceEnquiry;
