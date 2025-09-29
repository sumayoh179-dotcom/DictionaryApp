const input = document.querySelector("input");
    const btn = document.querySelector("button");
    const dictionry = document.querySelector(".dictionarry-app");

    async function fetchWord(word) {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      const json = await res.json();
      return json[0];
    }

    btn.addEventListener("click", createCard);

    async function createCard() {
      if (!input.value.trim()) return;

      const data = await fetchWord(input.value.trim());
      const partOfSpeechArray = data.meanings.map(m => m.partOfSpeech);

      dictionry.innerHTML = `
        <div class="card">
          <div class="property">
            <span>Word:</span>
            <span>${data.word}</span>
          </div>
          <div class="property">
            <span>Phonetic:</span>
            <span>${data.phonetic || ""}</span>
          </div>
          <div class="property">
            <span>Audio:</span>
            <audio controls src="${data.phonetics[0]?.audio || ""}"></audio>
          </div>
          <div class="property">
            <span>Definition:</span>
            <span>${data.meanings[0].definitions[0].definition}</span>
          </div>
          <div class="property">
            <span>Example:</span>
            <span>${data.meanings[0].definitions[0].example || "No example"}</span>
          </div>
          <div class="property">
            <span>Parts of Speech:</span>
            <span>${partOfSpeechArray.join(", ")}</span>
          </div>
        </div>
      `;
    }