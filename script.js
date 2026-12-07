const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const wanted = button.dataset.filter.split(" ");

    products.forEach((product) => {
      const tags = product.dataset.tags.split(" ");
      const match = wanted[0] === "all" || wanted.every((tag) => tags.includes(tag));
      product.hidden = !match;
    });

    filters.forEach((other) => other.classList.remove("active"));
    button.classList.add("active");
  });
});

// Click an item to see it larger
if (products.length) {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.innerHTML = `
    <button class="viewer-close" aria-label="Close">&times;</button>
    <img alt="">
    <p></p>`;
  document.body.appendChild(viewer);

  const bigImage = viewer.querySelector("img");
  const caption = viewer.querySelector("p");

  products.forEach((product) => {
    const image = product.querySelector("img");
    const name = product.querySelector("h2").textContent;

    // wrap the picture in a button so it also works with a keyboard
    const opener = document.createElement("button");
    opener.className = "opener";
    image.before(opener);
    opener.appendChild(image);

    opener.addEventListener("click", () => {
      bigImage.src = image.src;
      bigImage.alt = image.alt;
      caption.textContent = name;
      viewer.showModal();
    });
  });

  // close with the X, or by clicking outside the picture (Esc works too)
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || event.target.closest(".viewer-close")) {
      viewer.close();
    }
  });
}
