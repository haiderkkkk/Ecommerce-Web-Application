import React, { useEffect } from 'react'
import './ListProduct.css'
import { useState } from 'react'

import cross_icon from '../../assets/cross_icon.png'

const ListProduct = () => {

  const [allproducts, setAllProducts] = useState([]);
  const fetchInfo = async () => {
    try {
      const response = await fetch('http://localhost:4000/allproducts').then(res => res.json()).then(data => setAllProducts(data));
      console.log("All Products:", allproducts);



    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchInfo();
  }, []);

  const remove= async(id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type':'application/json'
      },
      body:JSON.stringify({id:id})
    })
    fetchInfo();
  }



  return (
    <div className='listProduct'>
      <h1>Product List</h1>
           
           <div className="productlist-format-main">
            <p>Products</p>
            <p>Title</p>
            <p>Old Price</p>
            <p>New Price</p>
            <p>Category</p>
            <p>Remove</p>
           </div>
           <div className="listproduct-allproducts">
            <hr />
          {allproducts.map((product,index) => (
            <div className="listproduct-format-main listproduct-format" key={index}>
            <img src={product.image} alt={product.name} className='listproduct-image' />
            <p>{product.name}</p>
            <p>${product.old_price}</p>
            <p>${product.new_price}</p>
            <p>{product.category}</p>
            <button className='listproduct-removebtn' onClick={()=>{remove(product.id)}}><img src={cross_icon} alt="" /></button>
             
            </div>
          ))}
           </div>


    </div>
  )
}

export default ListProduct
