import React from 'react'
import './CartItems.css'
import { useContext } from 'react'
import { ShopContext } from '../../Context/Context'
import remove_icon from '../Assets/cart_cross_icon.png'

const CartItems = () => {
    const {all_product, cartItems, removeFromCart,getTotalCartAmount} = useContext(ShopContext);

    if (!all_product) {
        return <div className="cartitems">Loading...</div>;
    }

    return (
    <div className='cartitems'>
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
        {all_product.map((p)=>{
            if(cartItems[p.id] > 0){
                return (
                    <div key={p.id}>
                        <div className="cartitems-format">
                            <img src={p.image} alt={p.name} />
                            <p>{p.name}</p>
                            <p>${p.new_price}</p>
                            <p className='cartitems-quantity'>{cartItems[p.id]}</p>
                            <p>${(p.new_price * cartItems[p.id])}</p>
                            <img 
                                src={remove_icon} 
                                onClick={() => removeFromCart(p.id)} 
                                alt="Remove" 
                                className='carticon-product-icon'
                            />
                        </div>
                        <hr />
                    </div>
                )
            }
            return null;

        })}
        <div className="cartitems-down">
            <div className="cartitems-total">
                <h1>Cart Totals</h1>
                <div className="cartitems-Total-Items">
                    <p>Subtotal</p>
                    <p>${getTotalCartAmount()}</p>
                </div>
                <hr />
                <div className="cartitems-Total-Items">
                    <p>Shipping fee</p>
                    <p>Free</p>

                    </div>
                    <hr />
                    <div className="cartitems-Total-Items">

                        <h3>Total</h3>
                        <h3>${getTotalCartAmount()}</h3>
                        </div>
            </div>
             <button>Proceed To CheckOut</button>
        </div>
        <div className="cartitems-promocode">
              <p>Enter Promo code</p>
              <div className="cartitems-promobox">
                    <input type="text" placeholder='Enter your code' />
                    <button>Apply Code</button>
              </div>

        </div>
        
    </div>
  )
}

export default CartItems
