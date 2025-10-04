class IceScramble {
  constructor() {
    this.levels = ["normal", "symbols", "missing"];
    this.symbolMap = {
      a: "@", b: "#", c: "$", d: "%", e: "&", f: "*", g: "+", h: "-", i: "=",
      j: "?", k: "!", l: "~", m: "^", n: "<", o: ">", p: "/", q: "[", r: "]",
      s: "|", t: ":", u: ";", v: ",", w: ".", x: "{", y: "}", z: "`"
    };
    this.originalWords = [
       "barong", "adobo", "sinigang", "jeepney", "bayanihan",
      "harana", "manananggal", "kutsinta", "kubo", "sapin", "bahag","missubbg",
      "balangay", "tinikling", "pamaypay", "salu-salo", "karinderya", "sari-sari",
      "kalesa", "duyan"
    ];

    this.resetGameData();
    this.cacheElements();
    this.bindEvents();
  }

  resetGameData() {
    this.words = [...this.originalWords];
    this.usedWords = [];
    this.currentWord = "";
    this.currentLevel = 0;
    this.correctCount = 0;
    this.totalScore = 0;
    this.timeLeft = 30;
    clearInterval(this.timerInterval);
  }

  cacheElements() {
    this.startBtn = document.getElementById("startBtn");
    this.gameDiv = document.getElementById("game");
    this.scrambledDiv = document.getElementById("scrambledWord");
    this.input = document.getElementById("userInput");
    this.submitBtn = document.getElementById("submitBtn");
    this.message = document.getElementById("message");
    this.timer = document.getElementById("timer");
    this.symbolLegend = document.getElementById("symbolLegend");
    this.levelDisplay = document.getElementById("levelDisplay");
    this.scoreDisplay = document.getElementById("scoreDisplay");
  }

  bindEvents() {
    this.startBtn.addEventListener("click", () => this.startGame());
    this.input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    this.checkAnswer();
  }
});
  }

  startGame() {
    this.resetGameData();
    this.startBtn.style.display = "none";
    this.gameDiv.style.display = "block";
    this.updateScore();
    this.nextWord();
  }

  scrambleWord(word) {
    return word.split('').sort(() => Math.random() - 0.5).join('');
  }

  symbolScramble(word) {
    const scrambled = this.scrambleWord(word);
    const usedSymbols = new Set();
    const symbolWord = scrambled.split('').map(char => {
      const symbol = this.symbolMap[char.toLowerCase()] || char;
      usedSymbols.add(`${symbol} = ${char.toLowerCase()}`);
      return symbol;
    });
    this.symbolLegend.textContent = "Symbol Legend: " + Array.from(usedSymbols).join(', ');
    return symbolWord.join('');
  }

  removeOneLetter(word) {
    const index = Math.floor(Math.random() * word.length);
    return word.slice(0, index) + word.slice(index + 1);
  }

  nextWord() {
    clearInterval(this.timerInterval);
    this.input.value = "";


    const levelTimes = [30, 20, 15];
    this.timeLeft = levelTimes[this.currentLevel] || 10;
    this.timer.textContent = `Time: ${this.timeLeft}`;
    this.symbolLegend.textContent = "";

    if (this.words.length === 0) {
      this.words = [...this.originalWords];
      this.usedWords = [];
    }

    const index = Math.floor(Math.random() * this.words.length);
    this.currentWord = this.words.splice(index, 1)[0];
    this.usedWords.push(this.currentWord);

    const levelName = this.levels[this.currentLevel];
    this.levelDisplay.textContent = `Level: ${levelName.charAt(0).toUpperCase() + levelName.slice(1)}`;
    let displayWord = "";

    if (levelName === "normal") {
      displayWord = this.scrambleWord(this.currentWord);
    } else if (levelName === "symbols") {
      displayWord = this.symbolScramble(this.currentWord);
    } else if (levelName === "missing") {
      displayWord = this.removeOneLetter(this.currentWord);
    }

    this.scrambledDiv.innerHTML = displayWord
      .split('')
      .map(letter => `<span class="letter-box">${letter}</span>`)
      .join('');

    this.startTimer();
  }

  checkAnswer() {
    const guess = this.input.value.toLowerCase();
    if (guess === this.currentWord.toLowerCase()) {
      this.correctCount++;
      this.totalScore++;
      this.updateScore();
      this.message.textContent = "Correct!";

      if (this.correctCount >= 3) {
        this.correctCount = 0;
        this.currentLevel++;
        if (this.currentLevel >= this.levels.length) {
          this.message.textContent = "Congratulations! You finished the game.";
          this.gameDiv.style.display = "none";
          this.startBtn.textContent = "Play Again";
          this.startBtn.style.display = "inline-block";
          return;
        }
      }

      this.nextWord();
    } else {
      this.message.textContent = "Wrong! Try again.";
    }
  }

  updateScore() {
    this.scoreDisplay.textContent = `Score: ${this.totalScore}`;
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      this.timer.textContent = `Time: ${this.timeLeft}`;
      if (this.timeLeft <= 0) {
        clearInterval(this.timerInterval);
        this.message.textContent = `Time's up! The word was: ${this.currentWord}`;
        this.nextWord();
      }
    }, 1000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new IceScramble();
});
