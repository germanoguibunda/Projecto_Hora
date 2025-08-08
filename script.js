function Carregar(){
    msg=document.getElementById('msg')
    img=window.document.getElementById('img')
    data= new Date()
    hora=data.getHours()
    msg.innerHTML = `Agora são ${hora} horas`
    if (hora>=0 && hora<12){
        img.src='fotomanha.png'
        document.body.style.background='wheat'
    }else if (hora >=12 && hora <18){
        img.src='fototarde.png'
        document.body.style.background='indianred'
    }else{
        img.src='fotonoite.png'
        document.body.style.background='darkslategrey'
    }
}