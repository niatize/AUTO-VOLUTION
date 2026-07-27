const span_div = document.getElementById('spn')
const connexion_form = document.getElementById('connexion_form')
connexion_form.addEventListener('submit',(e)=>{
    e.preventDefault();
    setTimeout(() => {
    span_div.innerHTML = `<div class="rotate"></div>`
    }, 3000);
})