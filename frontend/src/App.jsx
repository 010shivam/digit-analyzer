import { useState,useRef} from 'react'
import './App.css'
import Canvas from './Canvas'
function App() {
  const canvasRef = useRef(null)
  const [result,setResult]= useState(null)
  const [loading,setLoading] = useState(false)

  const handleClear = () => {
    canvasRef.current.clearCanvas()
  }
  const handleGuess= async()=>{
    const pixels =canvasRef.current.getProcessImage()
    console.log(pixels)
    const sum = pixels.reduce((a, b) => a + b, 0)
    if (sum < 5) {
      alert("Draw a digit first")
      return
    }
    setLoading(true)
    try{
      const res= await fetch("http://127.0.0.1:8000/predict",{
        method:"POST",
        headers:{
           "Content-Type": "application/json"
        },
        body: JSON.stringify({ pixels })
      })
      const data = await res.json()
      console.log(data)
      setResult(data)
      console.log(result)
    }
    catch(err){
      console.error(err)
      alert('server eroor')
    }
    finally{
      setLoading(false)
    }
  }
  return (
    <>
      <h1>Draw Digits !</h1>
      <div className="main">
        <section className="canvas">
        <Canvas ref={canvasRef}/>
      </section>
      <section className='guess-box'>
        <div className="buttons"><button className="clear"id = "clear" onClick={handleClear}>Clear</button>
        <button className="guess" id ="guess" onClick={handleGuess} disabled={loading}>{loading ? "Guessing..." : "Guess"}</button>
        </div>
        {result&&(<p>My guess is 🤔...{result.message} with {result.confidence}% confidence </p>)}
      </section>

      </div>
      
    </>
  )
}

export default App
