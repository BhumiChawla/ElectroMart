
const carouselSelectors = ['#glide_1', '#glide_2', '#glide_3', '#glide_4', '#glide_5'];

carouselSelectors.forEach(selector => {
  const slider = document.querySelector(selector);
  if (slider) {
    new Glide(slider, {
      type: 'carousel',
      startAt: 0,
      autoplay:3000,
      hoverpause: true,
      perView: 4,
      rewin: false,
      animationDuration: 800,
    }).mount();
  }
});






document.addEventListener("DOMContentLoaded", function() {

  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  function addToCart(product) {
      const isProductInCart = cartItems.some(item => item.id === product.id);
      if (!isProductInCart) {
          cartItems.push(product);
          localStorage.setItem("cartItems", JSON.stringify(cartItems));
          console.log("Product added to cart:", product);
      } else {
          console.log("Product is already in the cart:", product);
      }
  }
  const addToCartButtons = document.querySelectorAll(".product__btn");
  addToCartButtons.forEach(button => {
      button.addEventListener("click", function(e) {
          e.preventDefault();
          const productContainer = button.closest(".product");
          const product = {
              id: productContainer.querySelector("img").getAttribute("alt"), // Assuming the alt attribute is unique
              name: productContainer.querySelector("h3").textContent,
              img: productContainer.querySelector("img").getAttribute("src"),
              price: productContainer.querySelector(".product__price h4").textContent
          };
          addToCart(product);
      });
  });
});