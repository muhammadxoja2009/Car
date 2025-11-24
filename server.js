stripe-backend/server.js
const express = require("express");
const app = express();
const stripe = require("stripe")("YOUR_STRIPE_SECRET_KEY");
app.use(express.json());

app.post("/create-checkout-session", async (req,res)=>{
    const session = await stripe.checkout.sessions.create({
        payment_method_types:['card'],
        line_items:[{
            price_data:{
                currency:'usd',
                product_data:{name:'Car Detailing Booking'},
                unit_amount:req.body.amount
            },
            quantity:1
        }],
        mode:'payment',
        success_url:'http://localhost:5500/index.html?success=true',
        cancel_url:'http://localhost:5500/index.html?cancel=true'
    });
    res.json({id:session.id});
});

app.listen(3000,()=>console.log("Stripe server running on port 3000"));
