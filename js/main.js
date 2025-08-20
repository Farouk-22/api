// (function getApi() {
//   var xhttp = new XMLHttpRequest();
//   xhttp.onreadystatechange = function () {
//     if (this.readyState == 4 && this.status == 200) {
//       var element = this.responseText;
//       var mohamed = JSON.parse(element); //string to JSON
//       var data = mohamed.recipes;
//       var myText = "";
//       for (var i = 0; i < data.length; i++) {
//         var cartoona = `       
//                                 <div class="col-md-4 mb-4 text-center">
    
//                                    <img src="${data[i].image_url}" style="height:350px" class="img-fluid">
//                                    <h2>${data[i].title}</h2>
//                                    <h5>${data[i].publisher}</h5>
                         
//                                 </div>
//                         `;
//         myText = myText + cartoona;
//       }
//       document.querySelector(".test").innerHTML = myText;
//     }
//   };
//   xhttp.open(
//     "GET",
//     "https://forkify-api.herokuapp.com/api/search?q=pizza",
//     true
//   );
//   xhttp.send();
// })();

//==========================================================================

// fetch("https://dummyjson.com/products")
// .then(function(element){
//     return element.json();
// })
// .then(function(mohamed){
//     var data = mohamed.products;
//           var myText = "";
//       for (var i = 0; i < data.length; i++) {
//         var cartoona = `       
//                                 <div class="col-md-4 mb-4 text-center">
    
//                                    <img src="${data[i].images[0]}" style="height:350px" class="img-fluid">
//                                    <h2>${data[i].title}</h2>
//                                    <h5>${data[i].id}</h5>
//                                    <h5>${data[i].price}</h5>
                         
//                                 </div>
//                         `;
//         myText = myText + cartoona;
//       }
//       document.querySelector(".test").innerHTML = myText;

// });


//==========================================================================

// (async function getApi(){
//     var element = await fetch('https://jsonplaceholder.typicode.com/photos');
//     var data = await element.json();
//     var myText = "";
//     for(var i =0; i<data.length; i++){

//         var cartoona =  `
//                                 <div class="col-md-4 mb-4 text-center">

//                                    <img src="${data[i].url}">
//                                    <h2>${data[i].title}</h2>
//                                    <h5>${data[i].id}</h5>

//                                 </div>
//                         ` ;
//                         myText = myText + cartoona;

//     }
//                     document.querySelector(".test").innerHTML = myText;

// })();
