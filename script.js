document.querySelector(".donate-btn")
.addEventListener("click", () => {

fetch("/donate", {

method: "POST",

headers: {
"Content-Type":"application/json"
},

body: JSON.stringify({

name: "Anonymous",
email: "anonymous@email.com",
amount: 50

})

})
.then(res => res.json())
.then(data => {
alert(data.message);
});

});