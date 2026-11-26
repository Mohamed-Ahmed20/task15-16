const procontiner = document.querySelector("main")

const productId = localStorage.getItem("productId")


function display(data) {
    procontiner.innerHTML = `
     <div class="col-12 col-md-6">
                <div class="bg-white rounded-4 p-4">
                    <img src=${data.images[0]}
                        class="w-25 object-fit-contain rounded-3"
                        alt=${data.title}>
                </div>
            </div>
       <div class="product col-12 col-md-6">

                <h2 class="fw-bold mb-3">${data.title}</h2>

                <p class="text-secondary mb-4">
                    ${data.description}
                </p>

                <h3 class="text-warning fw-bold mb-4">$${data.price}</h3>

                <button class="btn btn-warning w-100 p-3 fw-bold">
                    Add To Cart
                </button>

            </div> `
}

function grtPro() {
    if (productId) {
        fetch(`https://dummyjson.com/products/${productId}`)
            .then((res) => res.json())
            .then((data) => display(data))
    }
}

grtPro()