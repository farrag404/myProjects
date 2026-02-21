const rowContent = document.getElementById('rowContent');
const btns = document.querySelectorAll(".nav-link");
const loading = document.getElementById('loading');

async function getMeal(mealName = 'pasta'){
    let data = await fetch('https://forkify-api.herokuapp.com/api/search?q=' + mealName);
    let result = await data.json();
    console.log(result.recipes);
    display(result.recipes);
    loading.classList.add('d-none');
}

getMeal();

function display(array){
    let box = '';
    for(let i = 0; i < array.length; i++){
        box += `<div class="col-md-6">
                    <div class="card mb-3">
                      <img src="${array[i].image_url}" class="card-img-top">
                      <div class="card-body">
                        <h5 class="card-title">${array[i].title}</h5>
                      </div>
                    </div>          
                </div>`
    }
    rowContent.innerHTML = box;
}

btns.forEach(function(btn){
    btn.addEventListener('click', function(e){
        let mealName = btn.innerHTML;
        getMeal(mealName);
        // btn.classList.add('active');
    })
})