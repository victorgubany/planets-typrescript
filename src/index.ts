var data:Planet[] = []

type Situation = "habitado" | "habitavel" | "inabitavel" | "inexplorado"

type Planet = {
    nome : string,
    coordenadas : [number,number,number,number],
    situacao : Situation,
    satelities : string[]
}

function makePayload(){
    let name:string = prompt("Nome do planeta : ") || ""
    let coordenada = validateCoordenate();
    let situacao = validateSituation()
    let satelite:string[] = []

    let newPlanet:Planet = {
        nome : name,
        coordenadas: coordenada,
        situacao,
        satelities: satelite 
    }
    savePlanet(newPlanet)
    alert("Seu Planeta foi salvo")
    menu();
}

function validateCoordenate() : [number,number,number,number]{
    let coordenada = prompt("Coloque as 4 coordenadas do planeta separadas por virgula\nExemplo: 1,2,3,4")
    let semEspacos = coordenada?.replace(/\s/g, '');
    let numbers = semEspacos?.split(',');
    let response: [number,number,number,number] 
    if(numbers?.length == 4){
        const finalCoords = numbers.map(num => Number(num));
        if (finalCoords.some(isNaN)) {
            alert("Por favor, use apenas números!");
            return validateCoordenate();
        }
        return finalCoords as [number, number, number, number];
    }
    else{
        alert("Você digitou algo errado, tente novamente")
        return validateCoordenate()
    }
}

function validateSituation():Situation{
    let situation = prompt(
        "Situações\n"+
        "-------------\n"+
        "1. Habitado\n" +
        "2. Habitavel\n" +
        "3. Inabitavel\n" +
        "4. inexplorado\n" 
    )
    switch(situation){
        case "1":
            return "habitado"
        case "2":
            return "habitavel"
        case "3":
            return "inabitavel"
        case "4":
            return "inexplorado"
        default:
            alert("Opção inválida!");
            return validateSituation();
    }
}

function formToAttSituation(){
    let nome = prompt('Digite o nome do planeta :')
    let planet = data.find(planet => planet.nome == nome)

    if(!planet){
        alert('Planeta não encontrado')
        return menu()
    }

    let situation = validateSituation();

    if(planet.situacao == situation){
        alert("O planeta já está com essa situação")
    }

    attSituationOfPlanet(planet.nome,situation)

    alert("A situacao do planeta " + planet.nome + " foi alterada para " + planet.situacao)

    return menu()
}

function formAddSatelite(){
    let nome = prompt('Digite o nome do planeta :') || ""
    let planet = data.find(planet => planet.nome == nome)

    if(!planet){
        alert('Planeta não encontrado')
        return menu()
    }
    let satelite = prompt('Digite o nome do satélitie :') || ""

    let exist = planet.satelities.find(satelitie => satelitie == satelite)

    if(!exist){
        addSatellite(nome,satelite)
        alert('O satélitie ' + satelite + " foi adicionado ao planeta " + planet.nome)
        return menu()
    }
    alert("O satélitie " + satelite + " já existe no planeta " + planet.nome)
    return menu()

}

function formDeleteSatelite(){
    let nome = prompt('Digite o nome do planeta :') || ""
    let planet = data.find(planet => planet.nome == nome)

    if(!planet){
        alert('Planeta não encontrado')
        return menu()
    }
    let satelite = prompt('Digite o nome do satélitie :') || ""

    let exist = planet.satelities.find(satelitie => satelitie == satelite)

    if(exist){
        removeSatellite(nome,satelite)
        alert('O satélitie ' + satelite + " foi removido do planeta " + planet.nome)
        return menu()
    }
    alert("O satélitie " + satelite + " não existe no planeta " + planet.nome)
    return menu()
}

function savePlanet(newPlanet:Planet){
    data.push(newPlanet)
}

function showPlanets(){
    // let list = data.join('\n')
    const info = data.map(p => {
        return `Planeta: ${p.nome} | Situação: ${p.situacao} | Satélites: ${p.satelities}`;
    }).join('\n');

    console.log(data)
    alert(info)
    return menu()
    
}

function attSituationOfPlanet(name:string,situation:Situation){
    const planet = data.find(planeta => planeta.nome === name)
    if(planet){
        planet.situacao = situation
    }
}

function addSatellite(name:string, satelite:string){
    const planet = data.find(planet => planet.nome == name)
    if(planet){
        planet.satelities.push(satelite)
    }
}

function removeSatellite(name:string, satelite:string){
    const planet = data.find(planet => planet.nome == name)
    if(planet){
        const remove = planet.satelities.find(remove => remove == satelite)
        if(remove){
            const index = planet.satelities.indexOf(remove)
            planet.satelities.splice(index)
        }
    }
}

function menu(){
    const options = Number(prompt(
        "MENU\n"+
        "--------------------\n"+
        "1. Novo Planeta\n"+
        "2. Atualizar situação do planeta\n"+
        "3. Adicionar satélitie a um planeta\n"+
        "4. Remover satélitie de um planeta \n" +
        "5. Listar Planetas\n" +
        "6. Sair"
    ))
    switch(options){
        case 1:
            makePayload()
            break;
        case 2:
            formToAttSituation()
            break;
        case 3:
            formAddSatelite()
            break;
        case 4:
            formDeleteSatelite()
            break;
        case 5:
            showPlanets()
            break;
        case 6:
            return
        default:
            menu();
            break;
    }
}

menu();

