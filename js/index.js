let links = document.querySelectorAll(".menu a");


for(let i=0; i<links.length; i++){
    links[i].addEventListener("click", function(){
        document.querySelector(".menu .active").classList.remove("active");
        links[i].classList.add("active");
        const category = links[i].getAttribute("data-category");
        console.log(category);
        getGames(category)
    })
}

getGames("mmorpg");

async function getGames(categoryName){
   const loading = document.querySelector(".loading");
   loading.classList.remove("d-none");
    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '775f08701emsh988130148fdbd3ep19c1d9jsn32ff84a6085d',
            'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    const apiResopnse = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${categoryName}`, options);
    const data = await apiResopnse.json();
    console.log(data);
    displayData(data);
    loading.classList.add("d-none");
}

function displayData(gamesData) {
    let gamesBox = ``;
    for (let i = 0; i < gamesData.length; i++) {
      
      gamesBox += `
       <div class="col">
       <div class="card h-100 bg-transparent" role="button" onclick="showDetails(${gamesData[i].id})">
          <div class="card-body">
             <figure class="position-relative">
                <img class="card-img-top object-fit-cover h-100" src="${gamesData[i].thumbnail}" />
             </figure>
 
             <figcaption>
                <div class="hstack justify-content-between">
                   <h3 class="h6 small"> ${gamesData[i].title} </h3>
                   <span class="badge text-bg-primary p-2">Free</span>
                </div>
 
                <p class="card-text small text-center opacity-50"> 
                    ${gamesData[i].short_description}   
                </p>
             </figcaption>
          </div>
 
          <footer class="card-footer small hstack justify-content-between">
 
             <span class="badge badge-color">${gamesData[i].genre}</span>
             <span class="badge badge-color">${gamesData[i].platform}</span>
 
          </footer>
       </div>
    </div>
       `;
    }
 
    document.getElementById("gameData").innerHTML = gamesBox;
}

function showDetails(id) {
   location.href = `./details.html?id=${id}`;
}
