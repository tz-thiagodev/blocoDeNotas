let bancoDeNotas = []
let id = 1

function salvarNota() {
    console.log("Deu bom")
    
    let conteudoNota = document.querySelector("#conteudoNota").value
    let objetoNota = {
        id: id,
        conteudoNota: conteudoNota
    }
    bancoDeNotas.push(objetoNota)
    id++

    mostrarNota()
    
    console.log(objetoNota)
    console.log(bancoDeNotas)
}

function mostrarNota() {
    let conteudoNotasSalvas = document.querySelector("#notasSalvas")
    let novaNota = ""

    bancoDeNotas.forEach(elemento => {
        novaNota = `
                    <div id="conteudo-notasSalvas">
                        <h3>Nota ${elemento.id}</h3>
                        <p>${elemento.conteudoNota}</p>
                    </div>
    
                   `

    });
    
    conteudoNotasSalvas.innerHTML += novaNota
}