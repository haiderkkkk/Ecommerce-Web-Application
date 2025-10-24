import React ,{createContext, useEffect} from "react";

import { useState } from "react";

export const ShopContext = createContext(null);

const getdefaultcart = () =>{
    let cart = {};
    for (let i=0; i<300+1; i++){
        cart[i] = 0;
    }
    return cart;
}


const ShopContextProvider = (props) => {
    const[all_product, setAllProduct] = useState([]);
    const [cartItems, setCartItems] = useState(getdefaultcart());

    useEffect(()=>{
        fetch("http://localhost:4000/allproducts")
        .then((res) => res.json())
        .then((data)=> setAllProduct(data))
        
        if(localStorage.getItem("auth-token")){
            fetch("http://localhost:4000/fetchcartdata", {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "Content-Type": "application/json",
                    "auth-token": `${localStorage.getItem("auth-token")}`
                }
            }).then((res) => res.json())
            .then((data) => {
                if(data.cart){
                    setCartItems(data.cart);
                }
            })
            .catch((error) => console.error("Error fetching cart from server:", error));
        }   
    },[])

    // Add to cart function
    const addToCart = (itemId) => {
        if (!itemId) return; // Guard clause for undefined itemId
        setCartItems((prev) => {
            const updatedItems = {
                ...prev,
                [itemId]: prev[itemId] + 1
            };
            console.log('Added to cart:', { itemId, quantity: updatedItems[itemId] });
            return updatedItems;
        });

        if(localStorage.getItem("auth-token")){
            fetch("http://localhost:4000/addtocart", {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "Content-Type": "application/json",
                    "auth-token": `${localStorage.getItem("auth-token")}`
                },
                body: JSON.stringify({"itemId": itemId})
            }).then((res) => res.json())
            .then((data) => console.log("Cart updated on server:", data))
            .catch((error) => console.error("Error updating cart on server:", error));
        }
    };

    // Remove from cart function
    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] - 1
        }));
        if(localStorage.getItem("auth-token")){
            fetch("http://localhost:4000/removefromcart", {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "Content-Type": "application/json",
                    "auth-token": `${localStorage.getItem("auth-token")}`
                },
                body: JSON.stringify({"itemId": itemId})
            }).then((res) => res.json())
            .then((data) => console.log("Cart updated on server:", data))
            .catch((error) => console.error("Error updating cart on server:", error));
        }

    };

    // Update cart item quantity directly
    const updateCartItemCount = (newAmount, itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: newAmount
        }));
    };

    // Get total cart amount
    const getTotalCartAmount = () => {
  let total = 0;
  for (const item in cartItems) {
    if (cartItems[item] > 0) {
      const product = all_product.find((p) => Number(p.id) === Number(item));
      if (product) {
        total += product.new_price * cartItems[item];
      }
    }
  }
  return total;
};


    // Get total cart items
    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    };

    const contextValue = {
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
        updateCartItemCount,
        getTotalCartAmount,
        getTotalCartItems
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;