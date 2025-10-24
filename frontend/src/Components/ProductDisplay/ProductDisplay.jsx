import React from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png'
import { useContext } from 'react'
import { ShopContext } from '../../Context/Context'

const ProductDisplay = (props) => {
    const {product} = props;
    const{addToCart} = useContext(ShopContext);
  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
            <img className='productdisplay-main-img' src={product.image} alt="" />
           </div>
      </div>
        <div className="productdisplay-right">
          <h1>{product.name}</h1>
          <div className="productdisplay-right-star">
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon}alt="" />
            <img src={star_icon} alt="" />
            <p>(122)</p>
          </div>
          < div className='productdisplay-right-price'>

            <div className="productdisplay-right-price-old">
                ${product.old_price}
            </div>
                      
            <div className="productdisplay-right-price-new">
                ${product.new_price}
            </div>
        
          </div>
          <div className="productdisplay-right-discription">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor ex quae excepturi quidem qui natus molestiae in necessitatibus consequatur nobis officiis aut asperiores labore aliquid animi nostrum, blanditiis doloremque explicabo?
          </div>
            <div className="productdisplay-right-size">
                <h1>Select Size</h1>
                <div className="productdisplay-right-size">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            
                  </div> 
                    <button 
                        onClick={() => {
                            addToCart(product.id);
                        }} 
                        className='productdisplay-right-addtocart'
                        disabled={!product}
                    >
                        Add to Cart
                    </button>
                    <p className='productdisplay-right-category'><span>Category:</span> Women ,T-Shirt, Crop Top</p>
                    <p className='productdisplay-right-category'><span>Tags:</span> Modern, Latest </p>
           
        </div>
    </div>
  )
}

export default ProductDisplay
