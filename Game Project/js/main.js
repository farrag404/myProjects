const rowBody = document.getElementById('rowBody');
const btns = document.querySelectorAll('.nav-link');
const details = document.getElementById('details');
const body = document.getElementById('body');
const nav = document.getElementById('nav');
const home = document.getElementById('home');

async function getData(gameDetail = 'mmorpg'){
  const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${gameDetail}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': '65d907b90emshe1f5fc752694f2dp153cc9jsnd7afca3a61b8',
      'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
    }
  };
  
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    display(result);
  } catch (error) {
    console.error(error);
  }

}

async function getDetails(id){
  const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': '65d907b90emshe1f5fc752694f2dp153cc9jsnd7afca3a61b8',
      'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
    }
  };
  
  try {
    const response = await fetch(url, options);
    const result = await response.json();
    console.log(result);
    displayDetails(result);
    details.classList.remove('d-none');
    body.classList.add('d-none');
    nav.classList.add('d-none');
    home.classList.add('d-none');
  } catch (error) {
    console.error(error);
  }
}

getData();

function display(array){
    let box = '';
    for(let i = 0; i < array.length; i++){
        box += `<div class="col-md-6 py-5 d-flex justify-content-center">
                  <div class="card" onclick="getDetails(${array[i].id})">
                    <img src="${array[i].thumbnail}" class="card-img-top">
                    <div class="card-body">
                      <h5 class="card-title">${array[i].title}</h5>
                      <p class="card-text">${array[i].short_description}</p>
                    </div>
                  </div>            
                </div>`;
    }
    rowBody.innerHTML = box;
}



btns.forEach(function(btn){
  btn.addEventListener('click', function(e){
    let gameDetail = btn.innerHTML;
    getData(gameDetail);
  
  // e.target.classList.add('active')
})
})

function displayDetails(array){

  let box = '';
  box += `<div class="container">
            <div class="header d-flex">
              <h1>Details Game</h1>
              <button id="close" class="btn ms-auto"><span class="fs-2 bg-danger"><i class="fa-solid fa-xmark"></i></span></button>
            </div>
            <div class="row py-5">
              <div class="col-md-6">
                <img class="w-75" src="${array.thumbnail}" alt="">
            </div>
            <div class="col-md-6">
              <h3>Title: ${array.title}</h3>
              <p>Category: <span class="bg-primary p-1 text-dark rounded-2 fw-bold">${array.genre}</span></p>
              <p>Platform: <span class="bg-primary p-1 text-dark rounded-2 fw-bold">${array.platform}</span></p>
              <p>Status: <span class="bg-primary p-1 text-dark rounded-2 fw-bold">${array.status}</span></p>
              <p>${array.description}</p>
              <button class="btn showBtn text-white fw-bold border-warning">Show Game</button>
            </div>
          </div>
        </div>`;
    details.innerHTML = box;

    const close = document.getElementById('close');

    close.addEventListener('click',function(e){
    details.classList.add('d-none');
    body.classList.remove('d-none');
    nav.classList.remove('d-none');
    home.classList.remove('d-none');
    })
}
