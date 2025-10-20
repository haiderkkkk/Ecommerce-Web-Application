import React from 'react'
import './AddProduct.css'
import upload_area from '../../assets/upload_area.svg'
import { useState } from 'react'

const AddProduct = () => {
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    
    const ImageHandler = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            // Create URL for preview and store it
            const previewURL = URL.createObjectURL(file);
            setImagePreview(previewURL);
        }
    };

    // Cleanup function to revoke object URL when component unmounts or image changes
    React.useEffect(() => {
        // Cleanup previous preview URL when image changes
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);
     
      const [productdetails, setProductDetails] = useState({
        name: '',
        old_price: '',
        new_price: '',
        category: '',
        image: "",
      });

    // Handle input changes
    const handleInputChange = (e) => {
      setProductDetails({...productdetails, [e.target.name]: e.target.value });
    }

   const AddProduct = async () => {
  try {
    let formData = new FormData();
    formData.append('product', image);

    const response = await fetch('http://localhost:4000/Upload', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    const responsedata = await response.json();
    console.log("Upload Response:", responsedata);

    if (responsedata.success) {
      // ✅ prepare updated product object
      const updated = {
        ...productdetails,
        image: responsedata.image_url,
      };

      // update state
      setProductDetails(updated);

      console.log("Updated Product Details (before saving):", updated);

      // send final product details to backend
      const saveResponse = await fetch('http://localhost:4000/addProduct', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updated),
      });

      const saveData = await saveResponse.json();
      if (saveData.success) {
        alert("Product Added Successfully");
      } else {
        alert("Error in adding product");
      }
      console.log("Save Response:", saveData);

    } else {
      console.error("Upload failed");
    }
  } catch (error) {
    console.error("Error uploading product:", error);
  }
};


  return (
    <div className='addProduct'>
      <h2>Add New Product</h2>
      <div className="addproduct-itemfield">
        <p>Product Name</p>
        <input value={productdetails.name} onChange={handleInputChange} type="text" name='name' placeholder='Enter Product Name' />
      </div>

        <div className="addproduct-price">

        <div className="addproduct-itemfield">

        <p>Price</p>
        <input value={productdetails.old_price} onChange={handleInputChange} type="number" name='old_price' placeholder='Enter Price' />
         </div>

    <div className="addproduct-itemfield">
        <p>Offer Price</p>
        <input value={productdetails.new_price} onChange={handleInputChange} type="number" name='new_price' placeholder='Enter Price' />
         </div>

     </div>
     

      <div className="addproduct-itemfield">
        <p>Category</p>

       <select value={productdetails.category} onChange={handleInputChange} name="category" className='add-product-selector'>
        <option value="">Select Category</option>
        <option value="women">Women</option>
        <option value="men">Men</option>
        <option value="kid">Kids</option>
       </select>

      </div>
       <div className="addproduct-itemfield">
        <p></p>
         <label htmlFor="file-input">
            <img 
                
                src={imagePreview || upload_area} 
                className='addproduct-thumbnail-image' 
                alt="Product thumbnail" 
            />
            </label> 
            <input 
                onChange={ImageHandler} 
                type="file" 
                name='image' 
                id='file-input' 
                accept="image/*"
                hidden 
            />
      </div>
      <button onClick={()=>{AddProduct()}} className='addproduct-btn'   >ADD</button>
      
    </div>
  )
}

export default AddProduct
