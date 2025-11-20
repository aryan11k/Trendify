import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = () => {
  return (
    <div className='DescriptionBox'>
      <div className="navigator">
        <div className="navBox">Description</div>
        <div className="navBox fade">Reviews (122)</div>
      </div>
      <div className="DescriptionBox-description">
        <p>Static desciption</p>
        <p>
            More static text
        </p>
      </div>
    </div>
  )
}

export default DescriptionBox
