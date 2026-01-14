import React, { useEffect, useState } from 'react'


function FaqItem({faq,index}) {
  const [isShow, setIsShow] = useState(false)

  useEffect(() =>{
    if(index === 0){
      setIsShow(true)
    }
  },[index])
  const handleClick = () =>{
    setIsShow((isShow)=>!isShow)
  }
  return (
    <div className='faq-box'>
      <div className="que" onClick={handleClick}>
        <button className={isShow ? "arrow" : ""}>&gt;</button>
        <div>{faq.question}</div>
      </div>
      {isShow && <div className='ans'>{faq.answer}</div>}
    </div>
  )
}

export default FaqItem

