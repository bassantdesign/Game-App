const searchParams = location.search;
const params = new URLSearchParams(searchParams);
const id = params.get("id");
let containerDetails = {};


(async function(){
    const options = {
        method: 'GET',
        headers: {
            'X-RapidAPI-Key': '775f08701emsh988130148fdbd3ep19c1d9jsn32ff84a6085d',
            'X-RapidAPI-Host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`, options);
    const responseData = await api.json();
    containerDetails = responseData;
    displayData();
    console.log(responseData);
})()

function displayData() {
    const detailsBox = `
    
    <div class="col-md-4">
    <figure>
       <img src="${containerDetails.thumbnail}" class="w-100" alt="details image" />
    </figure>
    </div>
 <div class="col-md-8">
    <div>
       <nav aria-label="breadcrumb">
          <ol class="breadcrumb align-items-center">
            <li class="breadcrumb-item"><a class= "text-info me-2 fs-3" href="./index.html">Home</a></li>
             <li class="text-white fs-3">title:</li>
             <li class="text-white ms-2 fs-4" aria-current="page">${containerDetails.title}</li>
          </ol>
       </nav>

       <nav aria-label="breadcrumb">
          <ol class="breadcrumb align-items-center">
             <li class="text-white fs-5">category:</li>
             <li class="one text-black text-bg-info p-1 ms-2 fw-bolder fs-6" aria-current="page">${containerDetails.genre}</li>
          </ol>
       </nav>

       <nav aria-label="breadcrumb">
          <ol class="breadcrumb align-items-center">
             <li class="text-white fs-5">platform:</li>
             <li class="one text-black text-bg-info p-1 ms-2 fw-bolder fs-6" aria-current="page">${containerDetails.platform}</li>
          </ol>
       </nav>

       <nav aria-label="breadcrumb">
          <ol class="breadcrumb align-items-center">
             <li class="text-white fs-5">status:</li>
             <li class="one text-black text-bg-info p-1 ms-2 fw-bolder fs-6" aria-current="page">${containerDetails.status}</li>
          </ol>
       </nav>

       <p class="text-white">${containerDetails.description}</p>  
    </div>
 </div>
    `;

    document.getElementById('detailsData').innerHTML = detailsBox;
}

let detailsData = document.querySelector("#btnClose")

detailsData.addEventListener("click",function(){
    location.href = "./index.html"
})
