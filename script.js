const menu=document.querySelector("#menu")
const nav=document.querySelector(".nav")
const navLink=document.querySelectorAll(".nav-link")
menu.addEventListener("click",()=>{
    nav.classList.toggle("active")
    if(nav.classList.contains("active")){
        menu.innerHTML=`<i class="fas fa-times"></i>`
    }else{
        menu.innerHTML=`<i class="fas fa-bars"></i>`
    }
})
navLink.forEach(link=>{
    link.addEventListener("click",()=>{
        nav.classList.remove("active")
        menu.innerHTML=`<i class="fas fa-bars"></i>`

        navLink.forEach(item=>{
            item.classList.remove("active")
        })
        link.classList.add("active")
    })
})

/* HERO SLIDER */
const slides=document.querySelectorAll(".hero-content")
const dots=document.querySelectorAll(".dot")
dots.forEach((dot,index)=>{
    dot.addEventListener("click",(e)=>{
        e.preventDefault()
        slides.forEach(slide=>{
            slide.classList.remove("active")
        })
        dots.forEach(dot=>{
            dot.classList.remove("active")
        })
        slides[index].classList.add("active")
        dot.classList.add("active")
    })
})

const cartBox=document.querySelector(".cart-box")
const closeCart=document.querySelector(".close-cart")
const cart=document.querySelector(".cart")
const addCart=document.querySelectorAll(".add-cart")
const totalPrice=document.querySelector(".total-price")
const cartCount=document.getElementById("cart-count")
const cartItems=document.querySelector(".cart-items")
//GET SAVE PRODUCT FROM CART
const products=JSON.parse(localStorage.getItem("cart")) || []
//SAVE PRODUCT TO CART 
function saveCart(){
    localStorage.setItem("cart",JSON.stringify(products))
}
// DISPLAY PRODUCT TO CART 
function displayCart(){
cartItems.innerHTML=""
let total=0
products.forEach((product,index)=>{
    const productTotal=product.price*product.quantity
    total+=productTotal

    cartItems.innerHTML+=`
    <div class = "cart-product">
    <h3>${product.name}</h3>
    <p>${Number(product.price).toLocaleString("en-US")} FCFA</p>
    <button onclick="decrease(${index})">-</button>
    <span>${product.quantity}</span>
    <button onclick="increase(${index})">+</button>
    <button onclick="removeProduct(${index})">Remove</button>
    </div>
    `
    ;
})
totalPrice.textContent=total.toLocaleString("en-US") + " FCFA"
cartCount.textContent=products.reduce((sum,product)=>sum+product.quantity,0)
}
  
addCart.forEach(button=>{
    button.addEventListener("click",()=>{
        const card=button.closest(".product-card")
        const name=card.querySelector("h3").textContent
        const price=Number(card.querySelector("strong").textContent.replace("FCFA","").replace(/,/g,""))
        const existingProduct=products.find(product=>product.name===name)
        if(existingProduct){
            existingProduct.quantity++
        }else{
             products.push({
            name:name,
            price:price,
            quantity:1
        })
        }
        saveCart()
        displayCart()
       
    })
})

cart.addEventListener("click",()=>{
    cartBox.classList.add("active")
    document.body.classList.add(".cart-open")
    displayCart()
})
closeCart.addEventListener("click",()=>{
    cartBox.classList.remove("active")
    document.body.classList.remove(".cart-open")
})

function increase(index){
    products[index].quantity++
    saveCart()
    displayCart()
}
function decrease(index){
    if(products[index].quantity>1){
        products[index].quantity--
    }
    saveCart()
    displayCart()
}
function removeProduct(index){
    products.splice(index,1)
    saveCart()
    displayCart()
}
displayCart()


// WHATSAPP ORDERING

const whatsappBtn = document.querySelector(".whatsapp-order")

whatsappBtn.addEventListener("click", () => {

    if(products.length === 0){
        alert("Your cart is empty!")
        return
    }

    let message = "Hello! I want to place an order.\n\n"
   let orderReference = "FS-" +
    Date.now().toString().slice(-6) + "-" +
    Math.floor(100 + Math.random() * 900);

message += `Order Reference: ${orderReference}\n\n`;

    let total = 0

    products.forEach(product => {

        let productTotal = product.price * product.quantity

        total += productTotal

        message += `Product: ${product.name}\n`
        message += `Price: ${product.price.toLocaleString("en-US")} FCFA\n`
        message += `Quantity: ${product.quantity}\n`
        message += `Subtotal: ${productTotal.toLocaleString("en-US")} FCFA\n\n`

    })
    message += `Total: ${total.toLocaleString("en-US")} FCFA`

    let phoneNumber = "237676852147"

    let whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappLink, "_blank")

})

// Search
const container=document.querySelector(".product-grid")
const view=document.querySelector(".view-all")
const search=document.querySelector("#search")
const cards=document.querySelectorAll(".product-card")
view.addEventListener("click",(e)=>{
    e.preventDefault()
    container.classList.toggle("show-all")
    showCards()
})
search.addEventListener("input",()=>{
    showCards()
})
function showCards(){
    const value=search.value.toLowerCase()
    const showAll=container.classList.contains("show-all")
    cards.forEach((card,index)=>{
        const name=card.querySelector("h3").textContent.toLowerCase()
        if(value!==""){
            card.classList.toggle("hidden",!name.includes(value))
        }else{
            card.classList.toggle("hidden",!showAll && index >=4)
        }
    })
}

// CATEGORY 
const categories=document.querySelectorAll(".category-card")
const categoryTitle=document.querySelector(".category-title")
const productContainer=document.querySelector(".product-container")
 let selectedCategory=""
 categories.forEach(category=>{
    category.addEventListener("click",()=>{
        selectedCategory=category.querySelector("h4").textContent
        categoryTitle.textContent=selectedCategory + " Products"
        productContainer.innerHTML=""

        if(selectedCategory==="SmartPhones"){
            productContainer.innerHTML=`
            <div class="product-cards">
            <img src="Champagne iPhone 16 Pro Duo.png">
            <h4>Iphone 16 Pro</h4>
            <p>885,000 FCFA</p>
            </div>

             <div class="product-cards">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300">
            <h4>Samsung Galaxy</h4>
            <p>450,000FCFA</p>
            </div>

             <div class="product-cards">
            <img src="https://www.phoneplacekenya.com/wp-content/uploads/2020/07/Apple-iPhone-12-Pro-a.jpg">
            <h4>Iphone 12 Pro </h4>
            <p>160,000 FCFA</p>
            </div>

            <div class="product-cards">
            <img src="OnePlus 12 Green Studio Showcase.png">
            <h4>One Plus 12</h4>
            <p>50,000 FCFA</p>
            </div>
            `;
        }
        else if(selectedCategory==="Earbuds $ HeadPhones"){
            productContainer.innerHTML=`
            <div class="product-cards">
            <img src="airpod-removebg-preview.png">
            <h4>EarBuds and HeadPhones</h4>
            <p>3,000 FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0fBS81cts_Qoi8COnOIFoxL-WPVG1MevjVgF3UfS5yw&s=10">
            <h4> HeadPhone</h4>
            <p>5,000 FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBxzo5qplU2c_9wEF8c59wXPT1cfs9zg6TR_IG4F1MTg&s=10">
            <h4>EarPiece</h4>
            <p>1,000 FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_knLzGzYCRoFZjMYyUmwgy_EIVnWYdSkTiBxVf7IsbQ&s=10">
            <h4>Bluetooth TWS</h4>
            <p>3,500 FCFA</p>
            </div>
            `;
        }
        else if(selectedCategory==="Smartwatches"){
            productContainer.innerHTML=`
            <div class="product-cards">
            <img src="smart2-removebg-preview.png">
            <h4>Ultra series Smartwatch</h4>
            <p>15,000FCFA</P>
            </div>

             <div class="product-cards">
            <img src="smart3-removebg-preview.png">
            <h4>Rebel Cactus</h4>
            <p>12,000FCFA</P>
            </div>

             <div class="product-cards">
            <img src="smartwatch-removebg-preview.png">
            <h4>HD display SmartWatch</h4>
            <p>15,000FCFA</P>
            </div>
            <div class="product-cards">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500">
            <h4>Minimalist smartwatch</h4>
            <p>18,000FCFA</p>
            </div>
            `;
        }
        else if(selectedCategory==="Tablets"){
            productContainer.innerHTML=`
        <div class="product-cards">
        <img src="ipad-removebg-preview.png">
        <h4>Ipad</h4>
        <p>35,000FCFA</p>
        </div>

          <div class="product-cards">
        <img src="https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600">
        <h4>Apple Ipad</h4>
        <p>650,000FCFA</p>
        </div>

          <div class="product-cards">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7fSMMkgLFHMR3Twqb-KTW7gsC7diFHvDoVoPPyvjeaA&s=10">
        <h4>Ipad 10th Generation</h4>
        <p>300,000FCFA</p>
        </div>

         <div class="product-cards">
        <img src="https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600">
        <h4>Apple Ipad Mini</h4>
        <p>350,000FCFA</p>
        </div>
        `;
        }
        else if(selectedCategory==="Accessories"){
            productContainer.innerHTML=`
            
            <div class="product-cards">
            <img src="charger-removebg-preview.png">
            <h4>Charger</h4>
            <p>1,000FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://cdn-img.oraimo.com/fit-in/600x600/CI/product/2025/11/04/OCW-1111EL.png">
            <h4>Oraimo Charger</h4>
            <p>3,000FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://m.media-amazon.com/images/I/51BAP2hTxJL.jpg">
            <h4>Samsung Charger</h4>
            <p>3,500FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://shop.landrover.co.uk/media/catalog/product/cache/38244231b37e0530de4a1f8846d67e2f/1/3/13ea3b5f90fa76d441b0ef5cf7f7702c.jpg">
            <h4>wireless RangeRover Charger</h4>
            <p>15,000FCFA</p>
            </div>
            `;
        }
        else if(selectedCategory==="Power Bank"){
            productContainer.innerHTML=`
            <div class="product-cards">
            <img src="powerbank-removebg-preview.png">
            <h4>PowerBank</h4>
            <p>10,000FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://cdn-img.oraimo.com/fit-in/600x600/NG/product/2024/08/30/OPB-1201OPB-1201-680-1.png">
            <h4>Oraimo 200,000mAh Powerbank</h4>
            <p>15,000FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCu5Uk3XwwaM08_Pvy5PPHxqLrkvRGM3E175cEcr9NTQ&s=10">
            <h4>AnkerPower Core</h4>
            <p>25,000FCFA</p>
            </div>

            <div class="product-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_zHYhpdxJpdEsPVrDHOx2JdChaYqSbZWwMfNKgAYtjQ&s=10">
            <h4>Oraimo Powerbank 300,000mAh</h4>
            <p>22,000FCFA</p>
            </div>

            `
        }
    })
 })
const backtoTop=document.querySelector(".back-to-top")
window.addEventListener("scroll",()=>{
   if(window.scrollY>300){
    backtoTop.classList.add("active")
   }else{
    backtoTop.classList.remove("active")
   }
})

// BRAND 
const brands=document.querySelectorAll(".brand-card")
const brandTitle=document.querySelector(".brand-title")
const brandContainer=document.querySelector(".brand-container")
let selectedBrand=""
brands.forEach(brand=>{
    brand.addEventListener("click",()=>{
        selectedBrand=brand.querySelector("img").alt 
        brandTitle.textContent=selectedBrand + " Products"
        brandContainer.innerHTML=""
        if(selectedBrand==="Apple"){
            brandContainer.innerHTML=`
            <div class="brand-cards">
            <img src="https://www.phoneplacekenya.com/wp-content/uploads/2020/07/Apple-iPhone-12-Pro-a.jpg">
            </div>

             <div class="brand-cards">
            <img src="OnePlus 12 Green Studio Showcase.png">
            </div>
            `;
        }
        else if(selectedBrand==="Samsung"){
            brandContainer.innerHTML=`
            <div class="brand-cards">
            <img src="https://images.samsung.com/is/image/samsung/p6pim/in/f2607/gallery/in-galaxy-z-fold8-ultra-f976-599179-sm-f976bdgdins-thumb-553735732">
            </div>

            <div class="brand-cards">
            <img src="https://cdn.tmobile.com/content/dam/t-mobile/en-p/cell-phones/samsung/Samsung-Galaxy-S26-FE/Graphite/Samsung-Galaxy-S26-FE-Graphite-thumbnail.png">
            </div>
            `;
        }
        else if(selectedBrand==="Vivo"){
            brandContainer.innerHTML=`
            <div class="brand-cards">
            <img src="https://asia-exstatic-vivofs.vivo.com/PSee2l50xoirPK7y/1793861134130/b55670d01a0e65dbd8cf96e11d7fc6f4.png">
            </div>

             <div class="brand-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0cAam7MQG7XmtjJ6bBbYDGAc-aMFkoYDuNyQIb7RYRw&s=10">
            </div>
            `
        }
        else if(selectedBrand==="Oppo"){
            brandContainer.innerHTML=`
            <div class="brand-cards">
            <img src="https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/reno15-series-en/list-page/reno15/480-600-darkblue.png">
            </div>

            <div class="brand-cards">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIxcyFT8fGerQeEkNt6BOJBNBdOYGdbdJ0K0TymiFZwg&s=10">
            </div>
            `
        }
        else if(selectedBrand==="Tecno"){
            brandContainer.innerHTML=`
            <div class="brand-cards">
            <img src="https://kmerphone.com/cdn/shop/files/Tecno-Spark-50-noir_200x.jpg?v=1776170250">
            </div>
            <div class="brand-cards">
            <img src="https://d13pvy8xd75yde.cloudfront.net/global/spark-40/5_5N-blue.png">
            </div>
            `
        }
        else if(selectedBrand==="Infinix"){
            brandContainer.innerHTML=`
            <div class="brand-cards">
            <img src="https://global.pro.infinixmobility.com/media/catalog/product/b/a/base_dive_blue_base_1_8.webp">
            </div>

             <div class="brand-cards">
            <img src="https://kmerphone.com/cdn/shop/files/Infinix-Smart-20-Noir_1024x1024.jpg?v=1779857070">
            </div>
            `
             
        }
    })
})

//FORM VALIDATION
const form=document.querySelector("#form")
const emailInput=document.querySelector("#email")
const errorMessage=document.querySelector("#error-message")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    const email=emailInput.value.trim()
    if(!email.includes("@")){
        errorMessage.textContent="Enter valid email"
        emailInput.classList.add("error")
        return
    }
    errorMessage.style.color="green"
    errorMessage.textContent=alert("Registration Successful")
})
emailInput.addEventListener("input",()=>{
    errorMessage.textContent=""
    emailInput.classList.remove("error")
    email.classList.add("success")
})

// Account
const accountBtn=document.querySelector(".account-btn")
const accountSidebar=document.querySelector(".account-sidebar")
const accountOverlay=document.querySelector(".account-overlay")
const closeAccount=document.querySelector("#closeAccount")
accountBtn.addEventListener("click",()=>{
    accountSidebar.style.transform="translateX(0)"
    accountOverlay.style.display="block"
})
closeAccount.addEventListener("click",()=>{
    accountSidebar.style.transform="translateX(-100%)"
    accountOverlay.style.display="none"
})

// FLASHSALES
let today= 5*60*60 
function count(){
    let hours=Math.floor(today/3600)
    let minutes=Math.floor((today % 3600)/60)
    let seconds= today % 60
    document.getElementById("countDown").textContent=
    String(hours).padStart(2,"0") + ":" +
    String(minutes).padStart(2,"0") + ":" + 
    String(seconds).padStart(2,"0")
    if(today>0){
        today--
    }else{
        today=5*60*60
    }
}
setInterval(count,1000)
count()

 AOS.init({
    duration:1000,
    once:false,
 });
   

 // LUCIDE 
 lucide.createIcons()

 // SWIPER
 var swiper = new Swiper(".mySwiper", {

    slidesPerView: 3,

    spaceBetween: 20,

    loop: true,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {

        0: {
            slidesPerView: 1,
        },

        600: {
            slidesPerView: 2,
        },

        900: {
            slidesPerView: 3,
        }

    }

});