const port = 4000;
const express = require("express");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
const jsonwebtoken = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const { type } = require("os");

// Middleware configuration
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// database connection with mongodb
mongoose.connect("mongodb+srv://haiderali43216_db_user:Haider43216@cluster0.2rjlrce.mongodb.net/e-commerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB successfully"))
.catch((err) => console.error("MongoDB connection error:", err));

// API Creation

app.get("/", (req, res) => {
    res.send("Hello from Backend");
});

// Test endpoint for JSON parsing
app.post("/test", (req, res) => {
    console.log("Test endpoint received body:", req.body);
    res.json({ received: req.body });
});




app.listen(port, (error) => {
    if (!error) {
        console.log("Server is Successfully Running, and App is listening on port " + port)
    } else {
        console.log("Error occurred, server can't start", error);
    }
 
});

// Image STORAGE ENGINE

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './Upload/Images');
    },
    filename: (req, file, cb) => {
        cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
});

const fileFilter = (req, file, cb) => {
    // Accept images only
    if (!file.originalname.match(/\.(jpg|JPG|jpeg|JPEG|png|PNG|gif|GIF)$/)) {
        req.fileValidationError = 'Only image files are allowed!';
        return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB max-limit
    },
    fileFilter: fileFilter
});

// Schema for Creating Product
const Product = mongoose.model('Product', {
    id :{
        type : Number,
        required : true,
    },
    name : {
        type : String,
        required : true,
    },
    image : {
        type : String,
        required : true,
    },
    category : {
        type : String,
        required : true,
    },
    new_price : {
        type : Number,
        required : true,
    },
    old_price : {
        type : Number,
        required : true,
    },
    date : {
        type : Date,
        default : Date.now,
    },
    availabe : {
        type : Boolean,
        default : true,
    },
});

app.post("/addProduct", async (req, res) => {
    let products = await Product.find({});
    let id;
    if (products.length > 0) {
      let last_product_array = products.slice(-1);
      let last_product = last_product_array[0];
      id = last_product.id + 1;
    } else {
      id = 1;
    }


    try {
        console.log("Request headers:", req.headers);
        console.log("Raw request body:", req.body);
        
        if (!req.body || Object.keys(req.body).length === 0) {
            console.log("Body is empty or undefined");
            return res.status(400).json({
                error: "Request body is empty",
                receivedHeaders: req.headers,
                contentType: req.headers['content-type']
            });
        }
        
        
        const requiredFields = ['name', 'image', 'category', 'new_price', 'old_price'];
        const missingFields = requiredFields.filter(field => req.body[field] === undefined);
        
        if (missingFields.length > 0) {
            return res.status(400).json({
                error: "Missing required fields",
                missingFields: missingFields
            });
        }
        
        const product = new Product({
            id: id,
            name: req.body.name,
            image: req.body.image,
            category: req.body.category,
            new_price: req.body.new_price,
            old_price: req.body.old_price
        });
        console.log(product);
        await product.save();
        console.log("Product saved successfully");
        res.json({ success: true, name:req.body.name });
       
    }
    catch (error) {
        res.status(400).send({ error: "Error creating product", details: error.message });
    }
});




// CREATE UPLOAD ENDPOINT FOR IMAGES
app.use('/images', express.static('Upload/Images'));
app.post('/Upload', (req, res) => {
    upload.single('product')(req, res, function(err) {
        if (err instanceof multer.MulterError) {
            // A Multer error occurred when uploading
            if (err.code === 'LIMIT_FILE_SIZE') {
                return res.status(400).json({
                    error: 'File size is too large. Max limit is 5MB'
                });
            }
            return res.status(400).json({
                error: err.message
            });
        } else if (err) {
            // An unknown error occurred
            return res.status(400).json({
                error: err.message
            });
        }
        
        // Everything went fine
        if (!req.file) {
            return res.status(400).json({
                error: 'No file uploaded'
            });
        }
        
        res.json({
            success: 1,
            image_url: `http://localhost:${port}/images/${req.file.filename}`
        });
    });
});

// CREATING API FOR DELETING PRODUCTS

app.post('/removeproduct', async (req, res) => {

    await Product.findOneAndDelete ({ id: req.body.id });
    console.log("Product Deleted Successfully");
    res.json({ 
        success: true,
        name:req.body.name 
        });



});

// CREATING API FOR FETCHING ALL PRODUCTS
app.get('/allproducts', async (req, res) => {
    let products = await Product.find({});
    console.log("ALLPRODUCTS FETCHED:", products);
    res.send(products);

}
);
// DB SCHEMA FOR USERS

const User = mongoose.model('User', {
    name : {
        type : String,

        required : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },

    password : {
        type : String,
        required : true,
    },
    cartData : {
        type : Object,
        
    },
    date : {
        type : Date,
        default : Date.now,
    },
});
// ENDPOINT FOR USER REGISTRATION
app.post('/signup', async (req, res) => {
   let check = await User.findOne({ email: req.body.email});
    if (check) {
        return res.status(400).json({ success: false, error: "Email already exists" });
    }
    let cart = {};
    for (let i = 0; i< 300; i++) {
        cart[i] = 0;
    }
    const user = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        cartData: cart,
    });
    await user.save();
   const data ={
    user : {
        id : user.id
    }
   }
   const token = jsonwebtoken.sign(data, 'Haider43216');
   res.json({success : true, token })

    
});
// API FOR USER LOGIN
app.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(400).json({ success: false, error: "Email not found" });
    }

    const passCompare = req.body.password === user.password;

    if (!passCompare) {
      return res.status(400).json({ success: false, error: "Incorrect password" });
    }

    const data = {
      user: {
        id: user.id
      }
    };

    const token = jsonwebtoken.sign(data, 'Haider43216');
    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server error", details: error.message });
  }
});
// Endpoint for new collecction
 app.get('/newcollection', async (req, res) => {
    let products = await Product.find({});
    let newcollection = products.slice(1).slice(-8);
    console.log("NEW COLLECTION FETCHED:", newcollection);
    res.send(newcollection);
 });
// Endpoint for popular in women
 app.get('/popularinwomen', async (req, res) => {
    let products = await Product.find({category:"women"});
    let popularinwomen = products.slice(0,8);
    console.log("POPULAR IN WOMEN FETCHED:", popularinwomen);
    res.send(popularinwomen);
    });

// creating middleware for fetching user
const fetchuser = (req, res, next) => {
    // Get the user from the jwt token and add id to req object
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).json({ error: "Please authenticate using a valid token" });
    }
    try {
        const data = jsonwebtoken.verify(token, 'Haider43216');
        req.user = data.user;
        next();
    }
    catch (error) {
        res.status(401).json({ error: "Please authenticate using a valid token" });
    }
};
   
    // Endpoint for addtocart
    app.post('/addtocart',fetchuser, async (req, res) => {
       let userdata = await User.findOne({_id : req.user.id});
       userdata.cartData[req.body.itemId] += 1;
         await User.findByIdAndUpdate({_id:req.user.id}, {cartData : userdata.cartData});
            res.json({ success: true, console : "Item added to cart"});
    

    });
    //endpoint for remove from cartdata
    app.post('/removefromcart',fetchuser, async (req, res) => {
        console.log("removed");
        let userdata = await User.findOne({_id : req.user.id});
        userdata.cartData[req.body.itemId] -= 1;
            await User.findByIdAndUpdate({_id:req.user.id}, {cartData : userdata.cartData});
               res.json({ success: true, console : "Item removed from cart"});

         });

         //endpont for fetchcartdata
           app.post('/fetchcartdata', fetchuser, async (req, res) => {
    let userdata = await User.findOne({ _id: req.user.id });
    res.json({ cart: userdata.cartData });
});



