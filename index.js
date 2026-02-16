import { InferenceClient } from 'https://cdn.skypack.dev/@huggingface/inference';

const form = document.getElementById("content")

form.addEventListener('submit',function (e){
    e.preventDefault()
    let data = new FormData(form)
    let textToTranslate = data.get('text')
    let language = data.get('language')
    getAIResponse(textToTranslate,language)
})

async function getAIResponse(text, language) {
  const response = await fetch("/.netlify/functions/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text, language }),
  });

  const data = await response.json();

  document.getElementById('original').innerText = 'Original Text👇';
  document.getElementById('translated').innerText = 'Your Translation👇';

  document.getElementById('translated-text').innerHTML = `
    <textarea disabled rows="4" cols="35">
      ${data.translation}
    </textarea><br>
    <button type="button" id="restart">Start Over</button>
  `;

  document.getElementById('restart').addEventListener('click', function(){
    window.location.reload();
  });
}



