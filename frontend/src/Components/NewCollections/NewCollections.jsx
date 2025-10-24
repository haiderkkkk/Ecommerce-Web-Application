import React, { useEffect } from 'react'
import './NewCollections.css'

import Item from '../Items/Item'
import { useState } from 'react'

const NewCollections = () => {

  const [new_Collection, setNewCollection] = useState([]);
   useEffect(() => {
    fetch("http://localhost:4000/newcollection")
    .then((res) => res.json())
    .then((data)=> setNewCollection(data))


   } , []);
  return (
    

    <div className='new-collections'>
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_Collection.map((item,i)=>{return <Item key={i} id={item.id} name={item.name} image ={item.image} new_price ={item.new_price} old_price ={item.old_price} />})}
      </div>
    </div>
  )
}

export default NewCollections
