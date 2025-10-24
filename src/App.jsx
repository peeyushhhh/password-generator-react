import { useState, useCallback, useEffect, useRef } from "react"

export default function App() {
  const [Length , setLength] = useState(8)
  const [numYes , setnumYes] = useState(false)
  const [charallow , setcharallow] = useState(false)
  const [pass , setpass] = useState("")
  const passwordRef = useRef(null)
  const passgen = useCallback(()=>{
    let passw = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numYes) str+= "0123456789"
    if (charallow) str+= "!@#$%&*/"
    for(let i = 1; i<=Length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      passw += str.charAt(char)
    }
    setpass(passw)
  },[Length,numYes,charallow,])
  const copyPaste = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(pass)
  },[pass])
  useEffect (()=>{passgen()},[Length,numYes,charallow,])
  return (
    <>
<div className="flex h-screen w-full items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"> 
  <div className="px-8 py-6 rounded-2xl bg-white shadow-lg w-full max-w-2xl">
    {/* Input and Button Container */}
    <div className="flex items-center mb-4">
      <input
        type="text"
        value={pass}
        readOnly
        placeholder="Password..."
        className="flex-1 h-12 rounded-l-full border
         border-gray-300 px-4 text-gray-700 
         shadow focus:outline-none focus:ring-1
          focus:ring-indigo-500"
      />
      
      <button 
      onClick={copyPaste}
      className="px-6 h-12
       bg-blue-700 text-white
        rounded-r-full hover:bg-blue-800 
        transition-colors">
        Copy
      </button>
    </div>
    
    {/* Length Controller Container */}
    <div className="flex text-sm gap-x-2">
      <div className="flex items-center gap-x-1">
        <input type="range" 
        min={6}
        max={100}
        value={
          Length}
        className="cursor-pointer"
        onChange={(e)=>{setLength(e.target.value)}}
        />
        <label>Length: {Length}</label>
      </div>
      <div className="flex items-center gap-x-2">
        <input type="checkbox"
        defaultChecked={numYes}
        id="numberInput"
        onChange={()=>{
          setnumYes((prev)=> !prev);
        }}
        />
        <label>Number</label>
      </div>
      <div className="flex items-center gap-x-2">
        <input type="checkbox"
        defaultChecked={charallow}
        id="charara"
        onChange={()=>{
          setcharallow((prev)=>!prev);
        }}
         />
         <label htmlFor="charinput"> Character</label>
         </div>
    </div>
  </div>
</div>




    </>
    
  )
      }
