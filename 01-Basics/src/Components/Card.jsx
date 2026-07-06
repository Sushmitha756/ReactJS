import React from 'react'

const Card = (props) => {
 console.log(props.user)
 console.log(props.age)
  return (
    <div className='card'>
    <h1>{props.user} {props.age}</h1>
    <p>{props.content}</p>
    <button>view profile</button>
    </div>
  )
}

export default Card


