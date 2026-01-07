
import {
  useRef,
  useEffect,
  useState,
  forwardRef,
  useImperativeHandle
} from "react"

const Canvas = forwardRef((props, ref) => {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    // MNIST-friendly defaults
    ctx.fillStyle = "black"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = "white"
    ctx.lineWidth = 15
    ctx.lineCap = "round"
  }, [])

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // refill black bg
    ctx.fillStyle = "black"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  

  const startDrawing = (e) => {
    const ctx = canvasRef.current.getContext("2d")
    ctx.beginPath()
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
    setIsDrawing(true)
  }

  const draw = (e) => {
    if (!isDrawing) return
    const ctx = canvasRef.current.getContext("2d")
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
    ctx.stroke()
  }

  const stopDrawing = () => setIsDrawing(false)

  // IMAGE PROCESSING
  const getProcessImage = ()=>{
    const canvas = canvasRef.current
    const smallCanvas = document.createElement('canvas')
    smallCanvas.width =28
    smallCanvas.height =28
    const smallCtx = smallCanvas.getContext('2d')

    //downscale
    smallCtx.drawImage(canvas,0,0,28,28)
    const imageData= smallCtx.getImageData(0,0,28,28).data
    const pixels =[]
    for (let i = 0; i < imageData.length; i += 4) {
    // take RED channel (same as grayscale for MNIST-style)
    const value = imageData[i]
    pixels.push(value)
  }
    return pixels
  }
// 👇 expose methods to parent
  useImperativeHandle(ref, () => ({
    clearCanvas,
    getProcessImage
  }))
  return (
    <canvas
    className="draw-box"
      ref={canvasRef}
      width={280}
      height={280}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      style={{ border: "1px solid #444" }}
    />
  )
})

export default Canvas
