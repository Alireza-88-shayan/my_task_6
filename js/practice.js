let left_button = document.getElementById("left")
let right_button = document.getElementById("right")
let image_1 = document.getElementById("image_1")
let image_2 = document.getElementById("image_2")

left_button.addEventListener("click", function() {
    if (image_1.style.left == "0px") {
        image_1.style.left = "-100%"
        image_2.style.left = "0px"
    }
    else if (image_2.style.left == "0px") {
        image_2.style.left = "100%"
        image_1.style.left = "0px"
    }
})

right_button.addEventListener("click", function() {
    if (image_2.style.left == "0px") {
        image_2.style.left = "100%"
        image_1.style.left = "0px"
    }
    else if (image_1.style.left == "0px") {
        image_1.style.left = "-100%"
        image_2.style.left = "0px"
    }
})

let flag = true

function change_images(){
    if (flag){
        image_1.style.left = "-100%"
        image_2.style.left = "0px"
        flag = false
    }
    else{
        image_2.style.left = "100%"
        image_1.style.left = "0px"
        flag = true
    }
}

setInterval(change_images, 10000)