const product_use = () => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
        .then((res) => res.json())
        .then((data) => {
            displayData(data.drinks);
        });
};

const displayData = (products) => {
    const card_div = document.getElementById("card-div");

    products.forEach((product) => {
        // console.log(product);

        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img class="thumb" src="${product.strDrinkThumb}">
            <h3>${product.strDrink}</h3>
            <h5>${product.strCategory}</h5>
            <p>${product.strInstructions.slice(0,50)}</p>
            <hr>
            <button onclick="handleAddtocard('${product.idDrink}')">Add to card</button>
            <button onclick="singleProduct('${product.idDrink}')" >Details</button>


        `;

        card_div.appendChild(div);
    });
};
let total=0;
totals=document.getElementById("totals").innerText=total

const handleAddtocard=(id)=>
     {
if(total<=6){
            total=total+1;
        totals=document.getElementById("totals").innerText=total
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then((res) => res.json())
        .then((data) => {
            const drink = data.drinks[0];

            const addtocard = document.getElementById("addto-card");
            const div=document.createElement("div");
            div.classList.add("single_card");

            div.innerHTML = `
                <h1>Details</>
                <h2>${drink.strDrink}</h2>
                <h4>Category: ${drink.strCategory}</h4>
                <h4>Alcoholic: ${drink.strAlcoholic}</h4>
                <p>${drink.strInstructions}</p>
            `;
            addtocard.appendChild(div)
            
        });
}
else{
    
    const addtocard = document.getElementById("addto-card");
    const div=document.createElement("div");
    div.innerHTML=`<h3>You can't add item more then 7 </h3>`
}
};
const singleProduct = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then((res) => res.json())
        .then((data) => {
            const drink = data.drinks[0];
            console.log(drink)

            const details = document.getElementById("details");

            details.innerHTML = `
                <h1>Details</>
                <h2>${drink.strDrink}</h2>
                <h4>Category: ${drink.strCategory}</h4>
                <h4>Alcoholic: ${drink.strAlcoholic}</h4>
                <p>${drink.strInstructions}</p>
            `;
        });
};
const search_card=()=>{
    const card_div = document.getElementById("card-div");
    card_div.innerHTML=""
    const product=document.getElementById("search-box").value;
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${product}`)
    .then((res) => res.json())
    .then((data)=>{
        if (data.drinks) {
            const drink=data.drinks[0]
            const search_card=document.getElementById("search_product")
            search_card.innerHTML= `
            <img class="thumb_search" src="${drink.strDrinkThumb}">
            <h3>${drink.strDrink}</h3>
            <h5>${drink.strCategory}</h5>
            <p>${drink.strInstructions.slice(0,50)}</p>
            <hr>
            <button onclick="handleAddtocard('${drink.idDrink}')">Add to card</button>
            <button onclick="singleProduct('${drink.idDrink}')" >Details</button>

            `
            
        }
    });
};

product_use();

