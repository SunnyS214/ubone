const women = document.getElementById("cat_women");
const men = document.getElementById("cat_men");
const children = document.getElementById("cat_children");

const modelImg = document.getElementById("model_img");
const smallHeading = document.getElementById("small_heading");
const bigHeading = document.getElementById("big_heading");

if (children && modelImg) { 
    children.addEventListener("click",  () => {
        modelImg.src = "./assets/boy_modal.png"; 
        modelImg.alt = "childrens's Latest Collection";
        smallHeading.innerHTML="ELEGANCE IS ELIMINATION"
        bigHeading.innerHTML="I make clothes <br>  make fashion. " 
        men.style.borderBottom="none"
        women.style.borderBottom="none"
        children.style.borderBottom="3px solid black"
        console.log('child source changed to men collection');
    });
} else {
    console.error("Error: child_women ya model_img element nahi mila.");
}

if (men && modelImg) { 
    men.addEventListener("click",  () => {
        modelImg.src = "./assets/men_modal.webp"; 
        modelImg.alt = "Men's Latest Collection";
        smallHeading.innerHTML="IN A WORLD FULLOF TRENDS"
        bigHeading.innerHTML="Fashions fade  <br>  style is eteranal. " 
        men.style.borderBottom="3px solid black"
        women.style.borderBottom="none"
        children.style.borderBottom="none"
        console.log('Image source changed to men collection');
    });
} else {
    console.error("Error: cat_men ya model_img element nahi mila.");
}

if (women && modelImg) { 
    women.addEventListener("click",  () => {
        modelImg.src = "./assets/women_modal.png"; 
        modelImg.alt = "Women's Latest Collection";
        smallHeading.innerHTML="DISCOVER COLLECTION"
        bigHeading.innerHTML="New women <br>  fashion arrival. " 
        women.style.borderBottom="3px solid black"
        men.style.borderBottom="none"
        children.style.borderBottom="none"
        console.log('Image source changed to women collection');
    });
} else {
    console.error("Error: cat_women ya model_img element nahi mila.");
}



// nav hover effect

// id="nav_home"
const shopbtn= document.getElementById("nav_shop")
const pagebtn= document.getElementById("nav_page")

shopbtn.addEventListener("mouseover" ,()=>{
    console.log('mouse hover on home btn')
})


pagebtn.addEventListener("mouseover" ,()=>{
    console.log('mouse hover on  page btn')
})


const shopmenu = document.getElementById("shop_menu");
const pagesmenu = document.getElementById("pages_menu");

shopbtn.addEventListener("mouseover" ,()=>{
    shopbtn.style.color="blue"
    // shopbtn.style.fontSize="25px"
    shopbtn.style.borderBottom="2px solid grey"
    shopmenu.style.visibility="visible"
} )

shopmenu.addEventListener("mouseleave" ,()=>{
    shopbtn.style.color=""
    shopbtn.style.fontSize=""
    shopbtn.style.borderBottom=""
    shopmenu.style.visibility="hidden"

// console.log('mouseout from shop menu')
} )




// pages
pagebtn.addEventListener("mouseover" ,()=>{
    pagebtn.style.color="blue"
    // shopbtn.style.fontSize="25px"
    pagebtn.style.borderBottom="2px solid grey"
    pagesmenu.style.visibility="visible"
} )

pagesmenu.addEventListener("mouseleave" ,()=>{
    pagebtn.style.color=""
    pagebtn.style.fontSize=""
    pagebtn.style.borderBottom=""
    pagesmenu.style.visibility="hidden"
} )


// sub home menu

const homebtn= document.getElementById("nav_home")
const homemenu= document.getElementById("home_menu")

homebtn.addEventListener("mouseover" ,()=>{
    homebtn.style.color="blue"
    // shopbtn.style.fontSize="25px"
    homebtn.style.borderBottom="2px solid grey"
    homemenu.style.visibility="visible"
} )



homemenu.addEventListener("mouseleave" ,()=>{
    homebtn.style.color=""
    homebtn.style.fontSize=""
    homebtn.style.borderBottom=""
    homemenu.style.visibility="hidden"
} )

