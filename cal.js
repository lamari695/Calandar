document.getElementById("star").value = current_date
function Onclick (id){
document.getElementsByClassName("calandar_button").style.color = blue
document.getElementsByClassName("calandar_button").style.border = 'solid blue'
}
function onHover(id){
document.getElementsByClassName("calandar_button").style.border = 'grey'
}
function arrowbutton(){


}
let current_date = new Date() 
let current_month = current_date.getMonth().getFullYear()

document.getElementById("sam").value = current_date