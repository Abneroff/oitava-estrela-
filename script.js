class CosmicEnigma {
  constructor() {
    this.currentPhase = 0
    this.phases = [
      // Charada tradicional
      {
        type: "charada",
        typeLabel: "CHARADA CÓSMICA",
        text: "O vazio sussurra três nomes. Três viajantes cruzam a escuridão eterna. O do meio carrega a verdade mais brilhante.",
        answer: "alnilam",
        hint: "Pense na constelação de Órion e suas três estrelas centrais.",
      },

      // Enigma visual ASCII
      {
        type: "visual",
        typeLabel: "ENIGMA VISUAL",
        visual: `    ✦
   ✦ ✦ ✦
  ✦  ✦  ✦
     ✦
   ✦   ✦
  ✦     ✦

Sete irmãs dançam juntas,
mas apenas seis são visíveis.
Qual é o nome deste aglomerado?`,
        answer: "pleiades",
        hint: "Um famoso aglomerado estelar na constelação de Touro.",
      },

      // Puzzle matemático
      {
        type: "code",
        typeLabel: "PUZZLE CÓSMICO",
        code: `CÓDIGO ESTELAR:
        
A = 1, B = 2, C = 3... Z = 26

Decodifique: 22-5-14-21-19

Esta é a deusa do amor,
o segundo planeta do Sol.`,
        answer: "venus",
        hint: "Use o código A=1, B=2... para decifrar os números.",
      },

      // Charada com lógica
      {
        type: "charada",
        typeLabel: "ENIGMA TEMPORAL",
        text: "Nasci há 4,6 bilhões de anos. Sou uma estrela anã amarela.<br>Sem mim, a vida na Terra não existiria.<br>Meu nome em português é simples.",
        answer: "sol",
        hint: "A estrela mais importante para nós.",
      },

      // Enigma visual de constelação
      {
        type: "visual",
        typeLabel: "MAPA ESTELAR",
        visual: `      ✦
     / \\
    ✦   ✦
   /     \\
  ✦       ✦
   \\     /
    ✦   ✦
     \\ /
      ✦

O caçador eterno aponta sua flecha.
Qual é seu nome?`,
        answer: "orion",
        hint: "A constelação mais famosa do céu noturno.",
      },

      // Puzzle de física
      {
        type: "code",
        typeLabel: "EQUAÇÃO CÓSMICA",
        code: `E = mc²

Quando uma estrela colapsa,
sua massa se concentra infinitamente.
Nem a luz escapa de sua gravidade.

Como chamamos esse fenômeno?`,
        answer: "buraco negro",
        hint: "Einstein previu sua existência com a relatividade.",
      },

      // Charada poética
      {
        type: "charada",
        typeLabel: "VERSO CÓSMICO",
        text: "Ela nasce gigante e morre em vermelho.<br>O ombro do caçador pulsa com sua luz ancestral. Seu nome ecoa através dos milênios.",
        answer: "betelgeuse",
        hint: "Uma supergigante vermelha em Órion.",
      },

      // Enigma de padrão
      {
        type: "visual",
        typeLabel: "SEQUÊNCIA GALÁCTICA",
        visual: `PADRÃO CÓSMICO:

🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘 ?

O que vem depois na sequência?
(responda com a palavra)`,
        answer: "lua nova",
        hint: "É um ciclo que se repete a cada 29,5 dias.",
      },

      // Puzzle científico
      {
        type: "code",
        typeLabel: "DADOS ESPACIAIS",
        code: `VELOCIDADE DA LUZ: 299.792.458 m/s

Se a luz de uma estrela leva 
4,37 anos para chegar até nós,
qual é a estrela mais próxima do Sol?

(nome em português)`,
        answer: "proxima centauri",
        hint: "Está no sistema Alpha Centauri.",
      },

      // Enigma filosófico
      {
        type: "charada",
        typeLabel: "REFLEXÃO CÓSMICA",
        text: "O tempo dobra, mas o quê permanece?<br>Fragmentos de luz que atravessaram o infinito<br>para tocar sua consciência neste momento.",
        answer: "memoria",
        hint: "O que guardamos das experiências vividas.",
      },

      // Enigma final complexo
      {
        type: "visual",
        typeLabel: "ENIGMA SUPREMO",
        visual: `∞ INFINITO ∞

No final dos tempos,
quando as últimas estrelas se apagarem,
quando a entropia alcançar seu máximo,
quando o universo esfriar até o zero absoluto,
apenas isto permanecerá em expansão eterna.

O que é?`,
        answer: "vazio",
        hint: "O estado final do universo segundo a termodinâmica.",
      },

      // Enigma bonus secreto
      {
        type: "code",
        typeLabel: "CÓDIGO FINAL",
        code: `MENSAGEM OCULTA:

01001111 01010010 01001001 01001111 01001110

Decodifique este binário.
Ele revela o nome do guardião
que observou toda sua jornada.`,
        answer: "orion",
        hint: "Converta cada grupo de 8 bits para ASCII.",
      },
    ]

    this.errorMessages = [
      "A luz ainda não tocou você.",
      "O cosmos permanece em silêncio.",
      "As estrelas não reconhecem essa resposta.",
      "O vazio ecoa com sua incerteza.",
      "A verdade se esconde nas sombras.",
      "Orion desvia o olhar.",
      "O tempo não dobra para essa resposta.",
      "A escuridão engole suas palavras.",
      "Os planetas sussurram: 'Tente novamente'.",
      "A nebulosa oculta a resposta correta.",
    ]

    this.finalMessage = `No fim de tudo, o que eu mais queria era te mostrar do meu jeito torto, 
    calado e às vezes bobo, o quanto você virou tudo. 
    
    Cada estrela aqui é uma memória que brilhou só porque você existiu nela. Cada detalhe escondido carrega um pedaço de verdade que nunca coube nas minhas palavras, 
    só no meu sentimento. Esse céu que desenhei não é só bonito é o mais perto que cheguei de dizer "eu te amo" sem usar as palavras. Porque você merece mais do que frases prontas. 
    
    Você merece o universo inteiro... e eu quis começar por Órion`

    this.init()
  }

  init() {
    this.enigmaText = document.getElementById("enigmaText")
    this.visualEnigma = document.getElementById("visualEnigma")
    this.codeEnigma = document.getElementById("codeEnigma")
    this.answerInput = document.getElementById("answerInput")
    this.submitBtn = document.getElementById("submitBtn")
    this.message = document.getElementById("message")
    this.phaseCounter = document.getElementById("phaseCounter")
    this.enigmaType = document.getElementById("enigmaType")
    this.gameInterface = document.getElementById("gameInterface")
    this.finalScreen = document.getElementById("finalScreen")
    this.hintBtn = document.getElementById("hintBtn")

    this.submitBtn.addEventListener("click", () => this.checkAnswer())
    this.answerInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.checkAnswer()
      }
    })
    this.hintBtn.addEventListener("click", () => this.showHint())

    this.answerInput.focus()
    this.displayCurrentPhase()
    this.createFloatingParticles()
  }

  createFloatingParticles() {
    const particles = document.querySelector(".particles")
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div")
      particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        animation: float ${15 + Math.random() * 10}s linear infinite;
        animation-delay: ${Math.random() * 15}s;
      `
      particles.appendChild(particle)
    }
  }

  normalizeAnswer(answer) {
    return answer
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
  }

  checkAnswer() {
    const userAnswer = this.normalizeAnswer(this.answerInput.value)
    const correctAnswer = this.phases[this.currentPhase].answer

    if (userAnswer === correctAnswer) {
      this.showSuccessMessage()
      setTimeout(() => {
        this.nextPhase()
      }, 2000)
    } else {
      this.showErrorMessage()
    }

    this.answerInput.value = ""
  }

  showSuccessMessage() {
    const successMessages = [
      "A verdade ressoa através do cosmos...",
      "As estrelas aplaudem sua sabedoria...",
      "O universo reconhece sua resposta...",
      "Orion acena em aprovação...",
      "A luz cósmica ilumina seu caminho...",
    ]

    const randomMessage = successMessages[Math.floor(Math.random() * successMessages.length)]
    this.message.textContent = randomMessage
    this.message.className = "message success"

    // Efeito visual de sucesso
    this.gameInterface.style.boxShadow = "0 0 100px rgba(100, 255, 100, 0.5)"

    setTimeout(() => {
      this.message.textContent = ""
      this.message.className = "message"
      this.gameInterface.style.boxShadow = ""
    }, 2000)
  }

  showErrorMessage() {
    const randomMessage = this.errorMessages[Math.floor(Math.random() * this.errorMessages.length)]
    this.message.textContent = randomMessage
    this.message.className = "message"

    // Efeito visual de erro
    this.gameInterface.style.boxShadow = "0 0 100px rgba(255, 100, 100, 0.3)"

    setTimeout(() => {
      this.message.textContent = ""
      this.gameInterface.style.boxShadow = ""
    }, 3000)
  }

  showHint() {
    const currentHint = this.phases[this.currentPhase].hint
    this.message.textContent = `💡 ${currentHint}`
    this.message.className = "message"
    this.message.style.color = "rgba(255, 215, 0, 0.8)"

    setTimeout(() => {
      this.message.textContent = ""
      this.message.style.color = ""
    }, 5000)
  }

  displayCurrentPhase() {
    const phase = this.phases[this.currentPhase]

    // Atualizar contador e tipo
    this.phaseCounter.textContent = `Fase ${this.currentPhase + 1} / ${this.phases.length}`
    this.enigmaType.textContent = phase.typeLabel

    // Limpar displays anteriores
    this.enigmaText.style.display = "none"
    this.visualEnigma.style.display = "none"
    this.codeEnigma.style.display = "none"

    // Mostrar o tipo correto de enigma
    switch (phase.type) {
      case "charada":
        this.enigmaText.innerHTML = phase.text
        this.enigmaText.style.display = "block"
        this.typewriterEffect(this.enigmaText, phase.text)
        break

      case "visual":
        this.visualEnigma.textContent = phase.visual
        this.visualEnigma.style.display = "block"
        break

      case "code":
        this.codeEnigma.textContent = phase.code
        this.codeEnigma.style.display = "block"
        break
    }

    // Mudar cor do tema baseado no tipo
    this.changeThemeColor(phase.type)
  }

  changeThemeColor(type) {
    const root = document.documentElement
    switch (type) {
      case "charada":
        root.style.setProperty("--theme-color", "#8a2be2")
        break
      case "visual":
        root.style.setProperty("--theme-color", "#00ff88")
        break
      case "code":
        root.style.setProperty("--theme-color", "#ffaa00")
        break
    }
  }

  typewriterEffect(element, text) {
    element.innerHTML = ""
    let i = 0
    const speed = 50

    function typeWriter() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i)
        i++
        setTimeout(typeWriter, speed)
      }
    }
    typeWriter()
  }

  nextPhase() {
    this.currentPhase++

    if (this.currentPhase >= this.phases.length) {
      this.showFinalScreen()
      return
    }

    this.gameInterface.classList.add("fade-out")

    setTimeout(() => {
      this.displayCurrentPhase()
      this.gameInterface.classList.remove("fade-out")
      this.gameInterface.classList.add("fade-in")
      this.answerInput.focus()

      setTimeout(() => {
        this.gameInterface.classList.remove("fade-in")
      }, 500)
    }, 500)
  }

  showFinalScreen() {
    this.gameInterface.classList.add("fade-out")

    setTimeout(() => {
      this.gameInterface.classList.add("hidden")
      this.finalScreen.classList.remove("hidden")

      // Efeito de digitação para mensagem final
      const finalTyping = document.getElementById("finalTyping")
      this.typewriterEffect(finalTyping, this.finalMessage)
    }, 500)
  }
}

// Inicializar o jogo quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
  new CosmicEnigma()
})
