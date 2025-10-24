import React from 'react'
import { useContext } from 'react';
import { ShopContext } from '../Context/Context';
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Items/Item';

import './CSS/ShopCategory.css'
const ShopCategory = (props) => {
  const {all_product} = useContext(ShopContext);
  return (
    <div className='shop-category'>
      <img src={props.banner} alt="" />
      <div className="shopcategory-index">
        <p>
          <span>Showing 1-12</span> Out of 36 Products
        </p>
         <div className="shopcategory-sort">
        Sort by <img src={dropdown_icon} alt="" />
      </div>

      </div>
      <div className="shopcategory-products">
        {all_product.map((item,i)=>{
          if(item.category===props.category){

          return <Item key={i} id={item.id} name={item.name} image ={item.image} new_price ={item.new_price} old_price ={item.old_price} />     
            }

        })}
      </div>
     <div className="shopcategory-loadmore">
      Explore More
     </div>

    </div>
  )
}

export default ShopCategory
