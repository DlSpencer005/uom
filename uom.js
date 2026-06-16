const logo = document.getElementById("logss");
const photo = document.querySelectorAll('#photo')
const slider = document.getElementById("slider");
const track = document.querySelector(".three");


// using uom logo to reload the webpage when clicked
logss.addEventListener("click", function() {
  window.location.href = "uom.html";
});

// duplicate div three images
track.innerHTML += track.innerHTML;

// use for each loop to add event listeners to each photo in div five
photo.forEach((photo) => {
  photo.addEventListener("mouseenter", () => {
    photo.style.transform = "scale(1.1)"; // zoom out to 110%
});

photo.addEventListener("mouseleave", () => {
    photo.style.transform = "scale(1)"; // return to normal size
});
})

// function to animate the slider in div nine
let position = 0;
const resetPoint = 480; // width of first set of items

function animate() {
    position--;

    if (Math.abs(position) >= resetPoint) {
        position = 0;
    }

    slider.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
}

animate();

// function to show a success message when the user clicks the submit button in the contact form
function finn(){
    Swal.fire({
  title: "Accepted",
  icon: "success",
  draggable: false
});
}
