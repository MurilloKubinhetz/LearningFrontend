/*
O JavaScript é uma linguagem case sensitive
metodos JavaScript
por Tag:getElementsByTagName()
por Id: getElementById()
por Nome: getElementsByName()
por Classe:getElementsByClassName()
por Seletor: getSeletor()
*/
let nome = window.document.getElementById('nome')
let email = document.querySelector('#email')
let assunto = document.querySelector('#assunto')
let nomeOk = false
let emailOk = false
let assuntoOk = false
let mapa = document.querySelector('#mapa')


nome.style.width='100%'
email.style.width='100%'
assunto.style.width='100%'

function validaNome(){
    let txtNome = document.querySelector("#txtNome")
    if(nome.value.length<3){
        txtNome.innerHTML = 'Nome Inválido'
        txtNome.style.color = 'red'
    }
    else{
        txtNome.innerHTML = 'Nome válido'
        txtNome.style.color = 'rgb(50,230,50'
        nomeOk=true
    }
}

function validaEmail(){
    let txtEmail = document.querySelector('#txtEmail')
    if(email.value.indexOf('@')==-1 || email.value.indexOf('.')==-1){
        txtEmail.innerHTML = 'Email inválido'
        txtEmail.style.color = 'red'
    }else {
        txtEmail.innerHTML = 'Email válido'
        txtEmail.style.color = 'rgb(50,230,50)'
    }
}
function validaAssunto(){
    let txtAssunto = document.querySelector('#txtAssunto')
    if(assunto.value.length>=100){
        txtAssunto.innerHTML = 'Texto muito grande'
        txtAssunto.style.color = 'red'
        txtAssunto.style.display = 'block'
    }
    else{
        txtAssunto.style.display='none'
        assuntoOk=true
        txtAssunto.innerHTML = 'Placeholder'
        txtAssunto.style.color = 'black'
    }
}
function enviar(){
    if(nomeOk==true && emailOk==true && assuntoOk==true){
        alert('Formulário enviado com sucesso!')
    }else{
        alert("Preencha o formulário corretamente antes de enviar")
    }
}
function mapaZoom(){
    mapa.style.width='800px'
    mapa.style.height='600px'
}
function mapaNormal(){
    mapa.style.width='400px'
    mapa.style.height='250px'
}