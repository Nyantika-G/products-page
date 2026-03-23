const products = [
  { name: "Apple", price: 1, image: "https://cdn.create.vista.com/api/media/small/125180304/stock-photo-apple-fruit-isolated-on-white-background" },
  { name: "Banana", price: 1, image: "https://extension.usu.edu/nutrition/images/Bananas.png" },
  { name: "Orange", price: 1.5, image: "https://www.shutterstock.com/image-photo/orange-fruit-slices-leaves-isolated-260nw-1386912362.jpg" },
  { name: "Mango", price: 3, image: "https://media.istockphoto.com/id/168370138/photo/mango.jpg?s=612x612&w=0&k=20&c=ENq2BrUV8dNH2rth_ZYBBtS9RWDwCbI25SfulxirmnQ=" },
  { name: "Pineapple", price: 4, image: "https://img.freepik.com/premium-photo/large-ripe-fruit-pineapple-bright-yellow-table-summer-top-view_262193-1498.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "Watermelon", price: 5, image: "https://thumbs.dreamstime.com/b/watermelon-fruit-salad-fresh-ripe-balls-32873247.jpg" },
  { name: "Strawberry", price: 3.5, image: "https://static.vecteezy.com/system/resources/thumbnails/041/491/350/small/ai-generated-strawberry-fruit-png.png" },
  { name: "Blueberry", price: 4.5, image: "https://images.unsplash.com/photo-1577916082233-f97ed22e4df8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJsdWViZXJyeXxlbnwwfHwwfHx8MA==" },
  { name: "Grapes", price: 2.5, image: "https://cdn.pixabay.com/photo/2021/01/05/05/30/grapes-5889697_1280.jpg" },
  { name: "Papaya", price: 3, image: "https://static.vecteezy.com/system/resources/thumbnails/014/943/860/small/fresh-ripe-papaya-tropical-fruit-with-papaya-seed-and-leaf-leaves-from-papaya-tree-papaya-fruits-on-wooden-background-free-photo.JPG" },
  { name: "Kiwi", price: 2.2, image: "https://static.vecteezy.com/system/resources/thumbnails/070/429/205/small/luminous-green-kiwi-slices-a-vibrant-detailed-closeup-of-fresh-fruit-texture-photo.jpeg" },
  { name: "Peach", price: 2.8, image: "https://png.pngtree.com/png-vector/20240127/ourmid/pngtree-the-peach-fruit-png-png-image_11500775.png" },
  { name: "Plum", price: 2.4, image: "https://t4.ftcdn.net/jpg/04/63/88/83/360_F_463888313_mfFaa2HRpPkfezIB8oUcgNruM3P9u2WB.jpg" },
  { name: "Pear", price: 2.1, image: "https://t4.ftcdn.net/jpg/06/47/05/59/360_F_647055930_AsfS0aXYXuUdCtexqRAoQnlb1C8epVDx.jpg" },
  { name: "Cherry", price: 4, image: "https://media.gettyimages.com/id/2156800101/photo/cherry-fruit.jpg?s=612x612&w=0&k=20&c=arkmQiQefR1P-XETjYySi4kp772vvkhYSZ1nZZ9GVdc=" },
  { name: "Avocado", price: 2.7, image: "https://thumbs.dreamstime.com/b/avocado-fruits-old-wooden-table-wth-foliage-background-39051067.jpg" },
  { name: "Guava", price: 1.8, image: "https://static.vecteezy.com/system/resources/thumbnails/048/241/700/small/close-up-a-pile-of-close-up-guava-fruit-fresh-organic-photo.JPG" },
  { name: "Passion Fruit", price: 3.2, image: "https://static.vecteezy.com/system/resources/thumbnails/027/810/656/small/realistic-of-a-bunch-of-passion-fruits-top-view-fruit-scenery-ai-generated-photo.jpg" },
  { name: "Dragon Fruit", price: 5.5, image: "https://gardenerspath.com/wp-content/uploads/2022/09/Best-Dragon-Fruit-Varieties-Feature.jpg" },
  { name: "Coconut", price: 3.8, image: "https://static.vecteezy.com/system/resources/thumbnails/022/650/143/small/coconut-tree-fruit-with-leaves-on-white-background-generative-ai-photo.jpeg" },
  { name: "Lemon", price: 1.2, image: "https://static.vecteezy.com/system/resources/thumbnails/028/102/610/small/lemon-fruit-isolated-free-photo.jpg" },
  { name: "Lime", price: 1.1, image: "https://thumbs.dreamstime.com/b/limes-19095865.jpg" }
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");

let cart = {};

// Display products
products.forEach((product, index) => {
  const div = document.createElement("div");
  div.classList.add("product");

  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>$${product.price}</p>
    <button onclick="addToCart(${index})">Add to Cart</button>
  `;

  productList.appendChild(div);
});

// Add to cart with quantity tracking
function addToCart(index) {
  const product = products[index];

  if (!cart[product.name]) {
    cart[product.name] = { ...product, quantity: 1 };
  } else {
    cart[product.name].quantity++;
  }

  updateCart();
}

// Update cart display
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  Object.values(cart).forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
    cartItems.appendChild(li);

    total += item.price * item.quantity;
  });

  totalDisplay.textContent = total.toFixed(2);
}