const productsRow = document.querySelector("main .row")

function getProduct() {
    fetch("https://dummyjson.com/products")
        .then((Response) => Response.json())
        .then((data) => {
            const products = data.products
            products.forEach((p) => {
                productsRow.innerHTML += `
                     <div class="col-12 md:col-6 lg:col-4">
                    <div
                        class="product h-100 bg-dark border border-secondary p-4 rounded-3 overflow-hidden  d-flex flex-column shadow">
                        <img class="w-100 h-100 bg-white rounded p-2 object-fit-contain" src="${p.images[0]}" alt="${p.title}"></img>
                        <div class="content d-flex flex-column flex-grow-1 pt-4">
                            <h3 class="h5 fw-bold text-white">${p.title}</h3>
                            <p class="small text-secondary">${p.description}</p>
                            <span class="fs-4 fw-bold text-warning mt-auto mb-3">$${p.price}</span>
                           <a href="./singel-product.html" > 
                           <button onclick="productId(${p.id})" class="p-3 rounded-6 border-white bg-muted-info ">view product
                           </button></a>
                        </div>

                    </div>

                </div> `



            }
            )
                ;


        })
}

getProduct()




function productId(id) {
localStorage.setItem("productId",JSON.stringify(id))
}