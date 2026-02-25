var menu=document.getElementById("menuIcon")
var closeIcon=document.getElementById("closeIcon")
var navitems=document.getElementById("items")



menu.addEventListener("click",()=>{
    navitems.classList.remove("hidden")
    menu.classList.add("hidden")
    closeIcon.classList.remove("hidden")
})

closeIcon.addEventListener("click",()=>{
    navitems.classList.add("hidden")
    menu.classList.remove("hidden")
    closeIcon.classList.add("hidden")
}

)