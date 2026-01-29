if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker Registered"));
}

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Added to cart!");
  });
});
