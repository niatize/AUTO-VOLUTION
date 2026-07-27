const objet_section = {
    "voir sur le maps":"location_conten",
    "siège commerciale":"siège",
    "localisation":"localisation",
    "biographie":"biographie"
}
const search = document.getElementById('search_2')
const form = document.getElementById('form_2')
form.addEventListener('submit',(e)=>{
let a = search.value.trim().toLowerCase()
    e.preventDefault()
        if(objet_section[a] !==undefined){
    window.location.href = `#${objet_section[a]}`
    search.value=""
        }else if(a ===""){
            alert('veuiller entrer la valeur de la section a rechercher')
        }else if(objet[a] === undefined){
            alert("cette section ne se trouve pas sur cette page ")
        }
}) 