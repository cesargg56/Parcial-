function reproducir(id){

let audio = document.getElementById(id)
audio.play()

}

function pausar(id){

let audio = document.getElementById(id)
audio.pause()

}

function alternar(id){

let audio = document.getElementById(id)

if(audio.paused){
audio.play()
}else{
audio.pause()
}

}