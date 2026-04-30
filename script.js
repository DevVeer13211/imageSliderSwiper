const stack = document.querySelector(".swiper");
const wrapper = document.querySelector(".swiper-wrapper");
const downBtn = document.querySelector("#downBtn");
const upBtn = document.querySelector("#upBtn");



let zIndex = 1;
const cardData = [
  {
    id: "card1",
    classes:
      "swiper-slide card h-full w-full rounded-g bg-zinc-100 overflow-hidden",
    src: "https://i.pinimg.com/736x/9e/46/31/9e463115060922c9276054962b961d43.jpg",
  },
  {
    id: "card2",
    classes:
      "swiper-slide card h-full w-full rounded-lg  bg-zinc-100 overflow-hidden",
    src: "https://i.pinimg.com/1200x/93/ae/e8/93aee88702b9c85780b4c660b8f073d4.jpg",
  },
  {
    id: "card3",
    classes:
      "swiper-slide card h-full w-full rounded-lg bg-zinc-100 overflow-hidden",
    src: "https://i.pinimg.com/1200x/9e/84/37/9e8437ef3ceeb8afc8b5b447affab9bb.jpg",
  },
  {
    id: "card4",
    classes:
      "swiper-slide card h-full w-full rounded-lg bg-zinc-100 overflow-hidden",
    src: "https://i.pinimg.com/1200x/20/c9/d2/20c9d2b9060447c1f9f01efc75147679.jpg",
  },
  {
    src:"https://i.pinimg.com/1200x/6e/8c/05/6e8c05a2d96bc6443595d0073490c32c.jpg",
  },
  {
    src:"https://i.pinimg.com/1200x/d2/b4/ef/d2b4ef2784d93448cccd199e2cddebbe.jpg",
  },
  {
    src:"https://i.pinimg.com/originals/da/7c/8b/da7c8ba89b958f0702091dac32ca8a6f.gif",
  },
  {
    src:"https://i.pinimg.com/originals/fe/1d/e4/fe1de441a1d74a40a0a5b93167d46f04.gif",
  }
];

cardData.forEach((element, index) => {
  const img = document.createElement("img");
  img.src = element.src;
  img.alt = "";
  img.className = "h-full w-full object-cover swiper-slide";

  wrapper.appendChild(img);
  console.log(wrapper);
});

function updateCards() {
  for (i = 0; i < cardData.length; i++) {
    let ind = 3;
    wrapper.children[i].style.zIndex = ind - i;
    ind--;
  }
}

// ⬇ Send top card to back
downBtn.addEventListener("click", () => {
  const firstChild = wrapper.firstElementChild;
  const secondChild = wrapper.children[1];
  if (firstChild) updateCards();

  // 1. Animate it sliding out downward
  firstChild.style.transition = "transform 0.4s ease, opacity 0.4s ease-out";
  firstChild.style.transform = "translateX(0%) translateY(-100%)"; // slide down
  firstChild.style.opacity = "0";

  // 2. After animation ends, move it to the back and reset styles
  setTimeout(() => {
    firstChild.style.transition = "none";
    firstChild.style.transform = "";
    firstChild.style.opacity = "";

    wrapper.appendChild(firstChild); // move to back
  }, 200); // match transition duration
});

// ⬆ Bring bottom card to front
upBtn.addEventListener("click", () => {
  const lastChild = wrapper.lastElementChild;
  if (lastChild) updateCards();

  // 1. Pre-position it below (no transition yet)
  lastChild.style.transition = "none";
  lastChild.style.transform = "translateX(0%) translateY(100%)";
  lastChild.style.opacity = "0";

  // 2. Move it to the front in DOM
  wrapper.insertBefore(lastChild, wrapper.firstElementChild);

  // 3. Force reflow so the browser registers the starting position
  lastChild.getBoundingClientRect();

  // 4. Now animate it sliding up into place
  lastChild.style.transition = "transform 0.4s ease, opacity 0.4s ease";
  lastChild.style.transform = ""; // back to original centered position
  lastChild.style.opacity = "";
});
