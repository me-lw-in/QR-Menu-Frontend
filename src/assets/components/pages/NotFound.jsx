import React from 'react'
import {Link} from 'react-router-dom'

const NotFound = () => {
  return (
    <div>
      <h3>Page doesnt exist</h3>
      <Link to={"/"}>
        <button>Go Home</button>
      </Link>
    </div>
  )
}

export default NotFound
