// Product Data

let products = [

{
    name: "Matte Lipstick",
    category: "lipstick",
    price: 499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80"
},

{
    name: "Professional Brush Set",
    category: "brush",
    price: 999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
},

{
    name: "Eyeshadow Palette",
    category: "palette",
    price: 1299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80"
},

{
    name: "Beauty Blender",
    category: "accessory",
    price: 299,
    rating: 4.5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2b_F-HorPcpHOjnI1hs3jmaR_Z4Ybc1w7gQ&s"
},

{
    name: "Compact Powder",
    category: "accessory",
    price: 699,
    rating: 4.7,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqAOKVHWFf2QRe-0MhxxF-XtOfS3cF4RGkLQ&s"
},

{
    name: "Liquid Lipstick",
    category: "lipstick",
    price: 599,
    rating: 4.8,
    image: "https://revlon.co.in/cdn/shop/files/8902656116840_12_1080x.jpg?v=1725273988"
}

];


// Display Products

function displayProducts(productList){

    let container =
    document.getElementById("productContainer");

    container.innerHTML = "";

    productList.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <img src="${product.image}"
            alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <p>⭐ ${product.rating}</p>

                <button
                onclick="addToWishlist('${product.name}')">

                Add to Wishlist

                </button>

            </div>

        </div>

        `;
    });
}


// Initial Load

displayProducts(products);


// Filter Products

function filterProducts(){

    let category =
    document.getElementById("categoryFilter").value;

    if(category === "all"){

        displayProducts(products);
    }

    else{

        let filteredProducts =
        products.filter(product =>
        product.category === category);

        displayProducts(filteredProducts);
    }
}


// Sort Products

function sortProducts(){

    let option =
    document.getElementById("sortOption").value;

    let sortedProducts = [...products];

    if(option === "priceLow"){

        sortedProducts.sort(
        (a,b) => a.price - b.price
        );
    }

    else if(option === "priceHigh"){

        sortedProducts.sort(
        (a,b) => b.price - a.price
        );
    }

    else if(option === "rating"){

        sortedProducts.sort(
        (a,b) => b.rating - a.rating
        );
    }

    displayProducts(sortedProducts);
}


// Wishlist Local Storage

let wishlist =

JSON.parse(
localStorage.getItem("wishlist")
) || [];


function addToWishlist(productName){

    if(!wishlist.includes(productName)){

        wishlist.push(productName);

        localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
        );

        displayWishlist();

        alert(
        productName +
        " added to wishlist ❤️"
        );
    }

    else{

        alert(
        "Product already in wishlist"
        );
    }
}


function displayWishlist(){

    let wishlistItems =
    document.getElementById("wishlistItems");

    wishlistItems.innerHTML = "";

    wishlist.forEach((item,index)=>{

        wishlistItems.innerHTML += `

        <li>

            ${item}

            <button
            onclick="removeWishlist(${index})">

            Remove

            </button>

        </li>

        `;
    });
}


function removeWishlist(index){

    wishlist.splice(index,1);

    localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
    );

    displayWishlist();
}


displayWishlist();


// Contact Form Validation

document.getElementById("contactForm")

.addEventListener("submit",

function(event){

    event.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let message =
    document.getElementById("message").value;

    if(
        name === "" ||
        email === "" ||
        message === ""
    ){

        alert(
        "Please fill all fields"
        );

        return;
    }

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(
        !email.match(emailPattern)
    ){

        alert(
        "Please enter a valid email"
        );

        return;
    }

    alert(
    "Message Sent Successfully!"
    );

    document
    .getElementById("contactForm")
    .reset();

});