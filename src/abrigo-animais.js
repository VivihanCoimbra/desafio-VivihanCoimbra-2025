class AbrigoAnimais {
  constructor() {
    //dados fixos dos animais e brinquedos validados
    this.animais = {
      "Rex": ["RATO", "BOLA"],
      "Mimi": ["BOLA", "LASER"],
      "Fofo": ["BOLA", "RATO", "LASER"],
      "Zero": ["RATO", "BOLA"],
      "Bola": ["CAIXA", "NOVELO"],
      "Bebe": ["LASER", "RATO", "BOLA"],
      "Loco": ["SKATE", "RATO"] 
    };

    this.brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];
  }

  // sequencia dos brinquedos
  contemSubsequencia(preferencia, lista) {
    let i = 0;
    for (let brinquedo of lista) {
      if (brinquedo === preferencia[i]) {
        i++;
        if (i === preferencia.length) return true;
      }
    }
    return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
     // Os 3 parametros iniciais separados por ","
    const pessoa1 = brinquedosPessoa1.split(",").map(x => x.trim());
    const pessoa2 = brinquedosPessoa2.split(",").map(x => x.trim());
    const listaAnimais = ordemAnimais.split(",").map(x => x.trim());

    // Verificar animal validado
    const setAnimais = new Set(listaAnimais);
    if (setAnimais.size !== listaAnimais.length || listaAnimais.some(a => !(a in this.animais))) {
      return { lista: null, erro: "Animal inválido" };
    }

    // Verificar brinquedo valido
    const temDuplicados = arr => new Set(arr).size !== arr.length;
    if (
      temDuplicados(pessoa1) || temDuplicados(pessoa2) ||
      [...pessoa1, ...pessoa2].some(b => !this.brinquedosValidos.includes(b))
    ) {
      return { lista: null, erro: "Brinquedo inválido" };
    }

    // Verificar as adoções
    let resultado = [];
    let contadorP1 = 0, contadorP2 = 0;
    let gatosP1 = [], gatosP2 = [];

    for (let animalNome of listaAnimais) {
      let preferencia = this.animais[animalNome];
      let pessoa1Ok = this.contemSubsequencia(preferencia, pessoa1);
      let pessoa2Ok = this.contemSubsequencia(preferencia, pessoa2);

      // Regra para o LOCO
      if (animalNome === "Loco") {
        const temSKATEeRATO_p1 = pessoa1.includes("SKATE") && pessoa1.includes("RATO");
        const temSKATEeRATO_p2 = pessoa2.includes("SKATE") && pessoa2.includes("RATO");
        pessoa1Ok = temSKATEeRATO_p1 && contadorP1 > 0;
        pessoa2Ok = temSKATEeRATO_p2 && contadorP2 > 0;
}
      // Regra do empate entre as duas pessoas
      if (pessoa1Ok && pessoa2Ok) {
        resultado.push([animalNome, "abrigo"]);
        continue;
      }

      
      if (pessoa1Ok && contadorP1 < 3) {
        if (["Mimi", "Fofo", "Zero"].includes(animalNome) && gatosP1.length > 0) {
          resultado.push([animalNome, "abrigo"]);
        } else {
          resultado.push([animalNome, "pessoa 1"]);
          contadorP1++;
          if (["Mimi", "Fofo", "Zero"].includes(animalNome)) gatosP1.push(animalNome);
        }
        continue;
      }
      
      if (pessoa2Ok && contadorP2 < 3) {
        if (["Mimi", "Fofo", "Zero"].includes(animalNome) && gatosP2.length > 0) {
          resultado.push([animalNome, "abrigo"]);
        } else {
          resultado.push([animalNome, "pessoa 2"]);
          contadorP2++;
          if (["Mimi", "Fofo", "Zero"].includes(animalNome)) gatosP2.push(animalNome);
        }
        continue;
      }

      // Ninguem pode adotar
      resultado.push([animalNome, "abrigo"]);
    }

    // Resultado em ordem do nome do animal
    resultado.sort((a, b) => a[0].localeCompare(b[0]));

    // 🔹 Formatar saída
    return {
      lista: resultado.map(([animal, destino]) => `${animal} - ${destino}`),
      erro: false
    };

  }
}
export { AbrigoAnimais as AbrigoAnimais };