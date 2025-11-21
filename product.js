const loadSkin = (id)=>{
    fetch("product.json").then(res =>res.json()).then(data=>{
        displaySkin(data);
    })
}

const displaySkin = (products) =>{
    const skinBtn = document.getElementById('skin-btn');
    skinBtn.innerHTML = "";

    products.forEach(product => {
        const skinDiv = document.createElement('div');
        console.log(product);
        skinDiv.innerHTML =`     <div class="card bg-sky-100 w-96 shadow-sm">
  <figure>
    <img
      src="${product.image_url}">
  </figure>
  <div class="card-body">
    <h2 class="card-title">${product.name}</h2>
    <p>${product.description}</p>
  </div>
</div>`;
        skinBtn.appendChild(skinDiv);
    })
}