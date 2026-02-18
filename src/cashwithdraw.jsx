import React, { useState } from "react";


const CashWithdraw = ({ onBack, onExit }) => {
 const [amount, setAmount] = useState("");


 const handleClick = (label) => {
   console.log(`${label} button clicked`);
 };


 const handleWithdraw = () => {
   if (!amount) {
     console.log("Please enter amount");
     return;
   }


   console.log(`Withdraw ₹${amount} initiated`);
 };


 return (
   <div className="bg-gray-800 min-h-screen flex items-center justify-center">


     {/* ATM Machine Body */}
     <div className="bg-gray-300 w-[800px] h-[550px] rounded-3xl shadow-2xl border-8 border-gray-500 relative flex items-center justify-center">


       {/* LEFT SIDE BUTTONS */}
       <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col justify-between h-[320px]">


         <button
           onClick={() => {
             handleClick("₹500");
             setAmount(500);
           }}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => {
             handleClick("₹1000");
             setAmount(1000);
           }}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => {
             handleClick("Back");
             onBack && onBack();
           }}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


       </div>


       {/* RIGHT SIDE BUTTONS */}
       <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col justify-between h-[320px]">


         <button
           onClick={() => {
             handleClick("₹2000");
             setAmount(2000);
           }}
           className="w-12 h-12 bg-gray-600 hover:bg-gray-700 rounded shadow-inner border-2 border-gray-700 active:scale-95 transition"
         ></button>


         <button
           onClick={() => {
             handleClick("₹5000");
             setAmount(5000);
           }}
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


       {/* SCREEN */}
       <div className="bg-blue-900 w-[600px] h-[400px] rounded-xl shadow-inner p-10 text-white relative">


         {/* Header */}
         <div className="text-center mb-8">
           <h1 className="text-3xl font-bold">Cash Withdrawal</h1>
           <p className="text-sm mt-2">Select or Enter Amount</p>
         </div>


         {/* Inside Labels */}
         <div className="absolute left-10 top-28 space-y-12 text-lg">
           <div>₹ 500</div>
           <div>₹ 1000</div>
           <div>Back</div>
         </div>


         <div className="absolute right-10 top-28 space-y-12 text-lg text-right">
           <div>₹ 2000</div>
           <div>₹ 5000</div>
           <div className="text-red-400">Exit</div>
         </div>


         {/* Custom Amount Input */}
         <div className="flex flex-col items-center mt-40">
           <input
             type="number"
             placeholder="Enter Custom Amount"
             value={amount}
             onChange={(e) => setAmount(e.target.value)}
             className="px-4 py-2 rounded text-black w-64 text-center"
           />


           <button
             onClick={handleWithdraw}
             className="mt-4 bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-semibold transition"
           >
             Withdraw
           </button>
         </div>


       </div>


     </div>


   </div>
 );
};


export default CashWithdraw;
