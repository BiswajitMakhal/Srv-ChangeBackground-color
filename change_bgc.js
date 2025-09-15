// 2.>
const btn = document.querySelector(".btn");
const bdy = document.body;

btn.addEventListener("click", () => {
  bdy.classList.toggle("black");
  btn.classList.toggle("black");
});
