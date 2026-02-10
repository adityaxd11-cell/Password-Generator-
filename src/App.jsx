import { useCallback, useState, useEffect, useRef } from 'react'



function App() {
  const[length, setlength] = useState(8)
  const[numallowed, setnumallowed] = useState(false)
  const[charallowed, setcharallowed] = useState(false)
  const[password, setpassword] = useState("")
  

  const passwordgenerator = useCallback(() =>{

    let pass =""
    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numallowed) str += "0123456789"
    if(charallowed) str += "!@#$%^&*()_+-=[]{}|;:'"

    for(let i = 1; i <= length; i++){
       let char = Math.floor(Math.random()*str.length+1)
       pass += str.charAt(char)
    }
    setpassword(pass)

  }, [length, numallowed, charallowed, setpassword])
  useEffect(() => {
    passwordgenerator()
  }, [length, numallowed, charallowed, passwordgenerator])
  return (
    <>
  <div className="min-h-screen flex items-start justify-center bg-black pt-20">
      <div className="w-full max-w-md bg-gray-700 rounded-xl shadow-lg px-6 py-4">
        <h1 className="text-white text-center text-xl font-semibold mb-4">
          Password generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-3 text-gray-700"
            placeholder="Password"
            readOnly
     
          />
          <button 
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range"
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => {setlength(e.target.value)}}
            />
            <label>length:{length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={numallowed}
            id='numberinput'
            onChange={(e) => {setnumallowed((prev) =>!prev);}}
            />
            <label htmlFor="numberinput">Number</label>
          </div>
           <div className='flex items-center gap-x-1'>
            <input type="checkbox"
            defaultChecked={charallowed}
            id='characterinput'
            onChange={(e) => {setcharallowed((prev) =>!prev);}}
            />
            <label htmlFor="characterinput">Character</label>
          </div>
        </div>
      </div>
    </div>

    </>
  )
}

export default App
