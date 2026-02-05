import React, { useEffect, useState } from 'react'
import './Header.css'
import { headerImages } from '../../assets/assets'

const Header = () => {

  const [index, setIndex] = useState(0)

  // auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % headerImages.length)
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  return (
  <div
    className='header'
    style={{ backgroundImage: `url(${headerImages[index]})` }}
  >

    <div className="header-contents">
      <h2>Order your favourite food here</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      <button>View Menu</button>
    </div>

    {/* RIGHT ARROW */}
    <div className="arrow" onClick={() => setIndex((index + 1) % headerImages.length)}>
      &gt;
    </div>

    {/* dots */}
    <div className="dots">
      {headerImages.map((_, i) => (
        <span
          key={i}
          className={i === index ? "dot active" : "dot"}
          onClick={() => setIndex(i)}
        ></span>
      ))}
    </div>

  </div>
)

}

export default Header
