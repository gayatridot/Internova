let btn = document.querySelector("button");
let h2 = document.querySelector("h2");

/*Multiline Comment*/

btn.addEventListener("click", function() {
  h2.textContent = "Open the browser Console (press F12 or Ctrl+Shift+I) to see the output.";
});

// Console statement 

console.log("Button Clicking")