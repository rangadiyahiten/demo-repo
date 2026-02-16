// console.log("My Name Is Hiten");

// let heading = document.getElementById("head");
// console.log(heading);

// heading.style.color = "red";
// heading.style.backgroundColor = "yellow";

// let paras = document.getElementsByClassName("para");
// console.log(paras);

// // console.log(Array.isArray(paras));
// // let convertedHTMLcollection = Array.from(paras);
// // console.log(convertedHTMLcollection);

// // console.log(Array.isArray(convertedHTMLcollection))

// // let htmltoarrayBYspread = [...paras]
// // console.log(htmltoarrayBYspread)
// // htmltoarrayBYspread.forEach((para)=> {
// //     para.style.border = "2px solid red"
// //     para.style.color = "blue"
// // });

// let allparas = document.getElementsByTagName("p")
// console.log(allparas)

// let convertallparas = Array.from(allparas)
// console.log(convertallparas)

// convertallparas.forEach((p)=>{
// p.style.color="blue"
// p.style.border="2px solid black "
// })

// console.log(document.images)
// console.log(document.forms)
// console.log(document.links)
// console.log(document.styleSheets)

let genders = document.getElementsByName("gender");
console.log(genders);

console.log(Array.isArray(genders));

genders.forEach((gender, index) => {
  if (index == 0) {
    gender.style.accentColor = "red";
    gender.checked = true;
  }
});

let paras = document.querySelectorAll(".para");
console.log(paras);

paras.forEach((para, index) => {
  if (index == 1) {
    para.style.border = "1px solid red";
    para.style.color = "blue";
  }
});
