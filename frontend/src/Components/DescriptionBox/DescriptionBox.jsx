import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="description-box-nav-box">Description</div>
        <div className="description-box-nav-box fade">Reviews</div>
      </div>
      <div className="description-box-description">
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eveniet ratione illo dolorum veritatis sit eius, laudantium eligendi aspernatur maxime nemo beatae minus ducimus cumque at iste. Aliquid quasi veritatis minima.</p>
      </div>
    </div>
  )
}

export default DescriptionBox
