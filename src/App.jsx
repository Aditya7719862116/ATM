import { useState } from 'react'
import './App.css'
import ATMHome from './ATMHome'
import BalanceEnquiry from './BalanceEnquiry'
import CashWithdraw from './cashwithdraw'
import ATMLogin from './ATMLogin'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ATMHome />
      <BalanceEnquiry/>
      <CashWithdraw/>
      <ATMLogin/>

    </>
  )
}

export default App
