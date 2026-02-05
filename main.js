const cursorFolower = document.getElementById("cursorFolower")
const cursor = document.getElementById("cursor")

function nada(e, interativo){

    const {target} = e
    
    // ==================================
    // anima o cursor
    const x = e.clientX - cursor.offsetWidth / 2
    const y = e.clientY - cursor.offsetHeight / 2
    cursor.style.transform = `translate(${x}px, ${y}px)`
    
    // se o target tiver um data-type...
    cursor.animate({opacity: interativo ? 0 : 1}, 500)


    // ============================================
    // anima a bola que segue
    
    // cria o objeto do KeyFrame
    const to = {
        top: `${e.clientY - cursorFolower.offsetHeight/2}px`, 
        left: `${e.clientX - cursorFolower.offsetWidth/2}px`,
        transform: `scale(${interativo ? 3 : 1})`
    }

    // cria o objeto de configuracao
    const config = {
        duration: 1000,
        fill: "both",
    }

    // anima
    cursorFolower.animate(to, config)
}


// inicio de tudo
// adiciono listner de movimentacao de mouse dentro do window (pagina toda, praticamente)
window.onmousemove = e => {

    
    // return: prox. elemento com o seletor | null se nao tiver
    const element = e.target.closest(".interativo"),
          interativo = element != null

    nada(e, interativo)

    // se for interativo, pega o type. Se nao for, atribui ""
    cursorFolower.children[0].className = interativo
    ? element.dataset.type
    : ""
}