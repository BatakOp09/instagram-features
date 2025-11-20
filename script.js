var arr = [
  {
    dp: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://plus.unsplash.com/premium_photo-1763378519176-eaa8c8e41233?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://images.unsplash.com/photo-1763333868819-9ae30223a897?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    dp: "https://plus.unsplash.com/premium_photo-1667520043080-53dcca77e2aa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://images.unsplash.com/photo-1763321402439-41eb2a0c7e7b?q=80&w=1856&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    dp: "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    story:
      "https://images.unsplash.com/photo-1763286056614-0fc228bf7139?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

let clutter = "";
arr.forEach(function (elem,indx) {
  clutter += `<div class="story">
                    <img id="${indx}" src="${elem.dp}" alt="">
                </div>`;
})
  
var stories = document.querySelector("#stories")
var fullscreen = document.querySelector("#fullscreen")

stories.innerHTML=clutter


stories.addEventListener("click", function (dets) {
   let val = arr[dets.target.id].story;
  fullscreen.style.display = "block"
  fullscreen.style.backgroundImage =
    `url(${val})`;
  
  setTimeout(function () {
    fullscreen.style.display="none"
  },3000)
})

let image = document.querySelector(".image");
let icon = document.querySelector('.image i');

image.addEventListener("dblclick", function (){
  icon.style.opacity = "0.6";
  icon.style.transform = "translate(-50%,-50%) scale(1)";

  setTimeout(function(){
    icon.style.opacity = "0";
  },2000)
})

let btn = document.querySelectorAll(".profilecard button")
let flag=0

btn.forEach(function (elem, idx) {
  elem.addEventListener('click', function () {
    if (flag == 0) {
      elem.innerHTML = "unfollow"
      elem.style.backgroundColor = "red";
      flag = 1
    }
    else {
      elem.innerHTML = "follow"
      elem.style.backgroundColor = "blue"
      flag=0
    }
  })
})

