const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const story = document.querySelector('.story');

function randomValueFromArray(array){
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

let storyText = "No dia da colheita, :insertx: foi escolhido(a) como tributo e sentiu o silêncio pesado tomar conta do distrito. As pessoas evitavam olhar enquanto :insertx: caminhava em direção a :inserty:. Na arena, tudo parecia sem vida. De repente, :insertx: :insertz:. Bob observava à distância — o tributo pesava 300 libras e o calor de 94 fahrenheit tornava tudo ainda mais difícil. No final, restou apenas o silêncio.";

const insertX = [
  "um tributo silencioso",
  "uma jovem corajosa",
  "um garoto assustado",
  "alguém que não queria estar ali"
];

const insertY = [
  "o centro da arena",
  "uma floresta escura",
  "um campo destruído",
  "uma área isolada"
];

const insertZ = [
  "tentou se esconder entre as árvores",
  "correu sem olhar para trás",
  "segurou o choro e continuou andando",
  "procurou por qualquer sinal de ajuda"
];

randomize.addEventListener('click', result);

function result() {

  let newStory = storyText;

  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);

  newStory = newStory.replaceAll(':insertx:', xItem);
  newStory = newStory.replace(':inserty:', yItem);
  newStory = newStory.replace(':insertz:', zItem);

  
  if(customName.value !== '') {
    const name = customName.value;
    newStory = newStory.replace("Bob", name);
  }

  if(document.getElementById("uk").checked) {
    const weight = Math.round(300 * 0.0714286) + " stone";
    const temperature =  Math.round((94 - 32) * 5/9) + " centigrade";

    newStory = newStory.replace("300 libras", weight);
    newStory = newStory.replace("94 fahrenheit", temperature);
  }
  story.textContent = newStory;
  story.style.visibility = 'visible';
}
