let user = document.getElementById('user')
let parol = document.getElementById('Parol')
let form = document.getElementById('form')


form.addEventListener('submit', (e) => {
    e.preventDefault()
    if(user.value === "Ramazon" && parol.value === "1234"){
        window.location.href = "yangi.html"
        alert("Siz tizimga kirdingiz")
    }
    else{
        alert("Siz tizimga kira olmadingiz")
    }
})