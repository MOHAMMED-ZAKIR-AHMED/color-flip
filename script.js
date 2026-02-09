const html = document.querySelector('body')
// const body = document.querySelector('body')
const black = document.querySelector('.btn1')
const blue = document.querySelector('.btn2')
const green = document.querySelector('.btn3')
const crimson = document.querySelector('.btn4')
const vibgyor = document.querySelector('.btn5')
const random = document.querySelector('.btn6')

setTimeout(()=>{
alert('Use Random Before Use OF VIBGYOR')
},8000);


black.addEventListener('click',function(){
  html.setAttribute('style','background-color:black')
}
)
blue.addEventListener('click',function(){
    html.setAttribute('style','background-color:blue')
}
)
  green.addEventListener('click',function(){
    html.setAttribute('style','background-color:green')
}
)
  crimson.addEventListener('click',function(){
    html.setAttribute('style','background-color:crimson')
}
)
random.addEventListener('click',()=>{
  const red = Math.floor(Math.random ()* 255)
  const green = Math.floor(Math.random() * 255)
  const blue = Math.floor(Math.random ()* 255)
  const color = `rgb(${red} , ${green}, ${blue})`
  html.style.backgroundColor = color
})
  vibgyor.addEventListener('click',function(){
    setTimeout(`html.setAttribute("style","background-image:linear-gradient(to top right,violet,indigo,blue,green,yellow,orange,red)"
        ,"background-repeat:no-repeat")`,1000)
}
)
   