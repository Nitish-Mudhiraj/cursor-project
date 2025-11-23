let main = document.querySelector("main")

let imgg = document.querySelector("img")


main.addEventListener("mousemove", (dets) => {
    imgg.style.left = dets.x + 'px'
       imgg.style.top = dets.y + 'px'
      
    
});

