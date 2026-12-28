import  { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './UseLayOutcss.css';
function UseLayout() {
    const boxRef = useRef(null);

  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0
  });

  useLayoutEffect(() => {
    const rect = boxRef.current.getBoundingClientRect();

    setDimensions({
      width: rect.width,
      height: rect.height
    });
  }, []);

  return (
    <div>
      <div
        ref={boxRef}
        style={{
          width: "300px",
          height: "150px",
          background: "orange",
          padding: "10px"
        }}
      >
        My Card
      </div>

      <h3>Width: {dimensions.width}px</h3>
      <h3>Height: {dimensions.height}px</h3>
    </div>
  );
}

export default UseLayout
