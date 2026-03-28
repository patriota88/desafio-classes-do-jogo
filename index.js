class heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        switch (this.tipo.toLowerCase()) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataaque = "Aartes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque generico";
            }

            console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
    
}

const heroi1 = new heroi ("Patriota", 30, "mago");
const heroi2 = new heroi ("Arthur", 25, "guerreiro");

heroi1.atacar();
heroi2.atacar();