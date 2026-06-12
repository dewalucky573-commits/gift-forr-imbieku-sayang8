/* ====================== */
/* AUDIO */
/* ====================== */

const bgMusic =
document.getElementById("bgMusic");

const muteBtn =
document.getElementById("muteBtn");

let musicMuted = false;

muteBtn.addEventListener("click",()=>{

if(musicMuted){

bgMusic.play();

muteBtn.innerHTML="🔊";

musicMuted=false;

}else{

bgMusic.pause();

muteBtn.innerHTML="🔇";

musicMuted=true;

}

});

/* ====================== */
/* PROGRESS */
/* ====================== */

let memoriesOpened = {

photo1:false,
photo2:false,
photo3:false,
photo4:false,
photo5:false,
letter:false,
song:false

};

let bouquetUnlocked = false;

/* ====================== */
/* SCENE */
/* ====================== */

function showScene(sceneId){

document
.querySelectorAll(".scene")
.forEach(scene=>{

scene.classList.remove("active");

});

document
.getElementById(sceneId)
.classList.add("active");

}

/* ====================== */
/* GIFT */
/* ====================== */

function openGift(){

showScene("flowerScene");

createFlowerRain();

setTimeout(()=>{

showScene("pinScene");

},3000);

}

/* ====================== */
/* FLOWER RAIN */
/* ====================== */

function createFlowerRain(){

for(let i=0;i<120;i++){

let flower=
document.createElement("div");

flower.innerHTML="🌸";

flower.style.position="fixed";

flower.style.left=
Math.random()*100+"vw";

flower.style.top="-100px";

flower.style.fontSize=
(20+Math.random()*20)+"px";

flower.style.zIndex="999";

flower.style.transition="6s linear";

document.body.appendChild(flower);

setTimeout(()=>{

flower.style.transform=
`translateY(${window.innerHeight+300}px)
rotate(720deg)`;

flower.style.opacity="0";

},100);

setTimeout(()=>{

flower.remove();

},7000);

}

}

/* ====================== */
/* PIN */
/* ====================== */

function checkPin(){

const pin=
document
.getElementById("pinInput")
.value;

const msg=
document
.getElementById("pinMessage");

if(pin==="220526"){

msg.innerHTML=
"Anjay bener 😆";

bgMusic.play();

setTimeout(()=>{

showScene("loadingScene");

},1000);

setTimeout(()=>{

showScene("orbitScene");

},3500);

}else{

msg.innerHTML=
"Kok salah gimana sie tanggal jadian kita seng 😭";

}

}

/* ====================== */
/* MEMORY DATA */
/* ====================== */

const memoryData = {

1:{
img:"assets/photos/foto1.jpeg",
text:"Kalo kamu meluk atau ngelakuin sesuatu ke bunga yang aku kasih aku ngerasa kaya aku yang dipeluk deh wkwkwkwk bunga kamu wangii bangett makasih yaa udah ngasih aku segala hwhe kamu effort bangett dehh aku sukakkk"
},

2:{
img:"assets/photos/foto2.jpeg",
text:"Liat gaa yang kemarin kita fotbar? pertama kali loh itu kita wkwkwkwk kenapa aku nembak nya pas akhir yaa wkwkwk nyesel dehh kaya udah lama banget tuh kita fotbarr kangenn deh udah mana kamu lucuk banget lagi wkwkwk"
},

3:{
img:"assets/photos/foto3.jpeg",
text:"Ini foto kamu yang paling LUCUKKK GEMESHH BANGETT aku salting pas kamu kirim ke akuu tauu gasiee pas engga disensor pake stiker cantiknya full keliatann"
},

4:{
img:"assets/photos/foto4.jpeg",
text:"Inget gaa kejadian aku nembak kamu wkwkwkk lucu deh kalo diinget aku juga engga nyangka kamu bakal nerima aku seng, makasihh yakkk semoga kita sama sama teruss."
},

5:{
img:"assets/photos/foto5.jpeg",
text:"Liatt seng anak anak kita nungguin lohh dirumahh heyy. Udah punya 5 anak ajaa ya belom lagi anak ganci kitaa."
}

};

/* ====================== */
/* FOTO */
/* ====================== */

function showMemory(id){

document
.getElementById("memoryImage")
.src =
memoryData[id].img;

document
.getElementById("memoryText")
.innerHTML =
memoryData[id].text;

document
.getElementById("photoModal")
.style.display =
"block";

memoriesOpened[
"photo"+id
]=true;

checkBouquet();

}

/* ====================== */
/* SURAT */
/* ====================== */

function showLetter(){

document
.getElementById("letterModal")
.style.display=
"block";

memoriesOpened.letter=true;

checkBouquet();

}

/* ====================== */
/* LAGU */
/* ====================== */

function showSong(){

document
.getElementById("songModal")
.style.display=
"block";

memoriesOpened.song=true;

checkBouquet();

}

/* ====================== */
/* TUTUP MODAL */
/* ====================== */

function closeModal(id){

document
.getElementById(id)
.style.display=
"none";

}

/* ====================== */
/* CEK BOUQUET */
/* ====================== */

function checkBouquet(){

const allOpened =

memoriesOpened.photo1 &&
memoriesOpened.photo2 &&
memoriesOpened.photo3 &&
memoriesOpened.photo4 &&
memoriesOpened.photo5 &&
memoriesOpened.letter &&
memoriesOpened.song;

if(allOpened && !bouquetUnlocked){

bouquetUnlocked=true;

const bouquet =
document
.getElementById("bouquetLock");

bouquet.innerHTML="🌸";

bouquet.classList.remove("locked");

alert(
"Yeyyy semua kenangan sudah dibuka ❤️"
);

}

}

/* ====================== */
/* BOUQUET */
/* ====================== */

function showBouquet(){

if(!bouquetUnlocked){

alert(
"Buka semua kenangan dulu ya sayang ❤️"
);

return;

}

showScene(
"bouquetScene"
);

}

/* ====================== */
/* KLIK LUAR MODAL */
/* ====================== */

window.onclick = function(event){

const photoModal =
document.getElementById("photoModal");

const letterModal =
document.getElementById("letterModal");

const songModal =
document.getElementById("songModal");

if(event.target===photoModal){

photoModal.style.display="none";

}

if(event.target===letterModal){

letterModal.style.display="none";

}

if(event.target===songModal){

songModal.style.display="none";

}

};