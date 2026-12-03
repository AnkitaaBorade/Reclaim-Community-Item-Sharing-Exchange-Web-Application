// Reclaim marketplace module. The full shared data/search implementation is in app.js.
document.addEventListener("DOMContentLoaded",function(){
  const page=document.querySelector('[data-page="explore"]');
  if(page && window.ReclaimApp) console.info("Reclaim marketplace ready", window.ReclaimApp.active().length, "active listings");
});
