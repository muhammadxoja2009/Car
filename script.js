/* DARK MODE */
function toggleTheme(){
    document.body.classList.toggle("dark");
}

/* CONTACT FORM */
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("successMsg").style.display="block";

    // EmailJS
    emailjs.send("YOUR_SERVICE_ID","YOUR_TEMPLATE_ID",{
        name:this[0].value,
        phone:this[1].value,
        message:this[2].value
    });

    // Telegram
    let message="Contact:\nName:"+this[0].value+"\nPhone:"+this[1].value+"\nMessage:"+this[2].value;
    sendTelegram(message);

    setTimeout(()=>{document.getElementById("successMsg").style.display="none";},3000);
    this.reset();
});

/* BOOKING FORM */
document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();

    let order={
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value
    };

    let orders=JSON.parse(localStorage.getItem("orders")||"[]");
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    document.getElementById("bookingSuccess").style.display="block";

    // Telegram
    let msg="New Booking:\nName:"+order.name+"\nPhone:"+order.phone+"\nDate:"+order.date+"\nTime:"+order.time;
    sendTelegram(msg);

    setTimeout(()=>{document.getElementById("bookingSuccess").style.display="none";},3000);
    this.reset();
});

/* TELEGRAM FUNCTION */
function sendTelegram(text){
    let bot="YOUR_BOT_TOKEN";
    let chat="YOUR_CHAT_ID";

    fetch(`https://api.telegram.org/bot${bot}/sendMessage`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({chat_id:chat,text:text})
    });
}

/* FADE-IN ANIMATION */
const fadeElements=document.querySelectorAll(".fade-in");
function checkFade(){
    fadeElements.forEach(el=>{
        let pos=el.getBoundingClientRect().top;
        if(pos<window.innerHeight-100){el.classList.add("show");}
    });
}
window.addEventListener("scroll",checkFade);
window.addEventListener("load",checkFade);

/* PWA INSTALL */
if('serviceWorker' in navigator){
    navigator.serviceWorker.register('service-worker.js');
}
