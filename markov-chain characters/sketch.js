
//A Markov chain is a statistical model that predicts the next item in a sequence based only on the current state. Here:

//The current state is a 2-character substring.

//The model predicts what character usually follows that substring in the original text.

var txt =
  "The unicorn is a legendary creature that has been described since antiquity as a beast with a large, pointed, spiraling horn projecting from its forehead. The unicorn was depicted in ancient seals of the Indus Valley Civilization and was mentioned by the ancient Greeks in accounts of natural history by various writers, including Ctesias, Strabo, Pliny the Younger, and Aelian.[1] The Bible also describes an animal, the re'em, which some translations have erroneously rendered with the word unicorn.[1] In European folklore, the unicorn is often depicted as a white horse-like or goat-like animal with a long horn and cloven hooves (sometimes a goat's beard). In the Middle Ages and Renaissance, it was commonly described as an extremely wild woodland creature, a symbol of purity and grace, which could only be captured by a virgin. In the encyclopedias its horn was said to have the power to render poisoned water potable and to heal sickness. In medieval and Renaissance times, the tusk of the narwhal was sometimes sold as unicorn horn.";
var order = 2;
var ngrams = {};
var button;

function setup() {
  noCanvas(); 

  //Analyzes the input text and fills the ngrams dictionary:

  //For each substring of length order, it stores the next character that follows it.

  // For example, if txt contains "the", it will store "th" → "e" in ngrams.

  for (var i = 0; i <= txt.length - order; i++) {
    var gram = txt.substring(i, i + order);

    if (!ngrams[gram]) {
      ngrams[gram] = [];
    }
    ngrams[gram].push(txt.charAt(i + order));
  }
  button = createButton('generate'); //Creates a button labeled "generate" and binds it to the markovIt() function.
  button.mousePressed(markovIt);
  console.log(ngrams); // Logs the constructed ngrams object for debugging
}

function markovIt() {
  var currentGram = txt.substring(0, order);
  var result = currentGram;

  for (var i = 0; i < 100; i++) {
    var possibilities = ngrams[currentGram];  //Looks up what characters can follow the current gram (ngrams[currentGram]).
    if (!possibilities) {
      break;
    }
    var next = random(possibilities); //Randomly picks one of them
    result += next;  //Adds it to the result string
    var len = result.length;
    currentGram = result.substring(len - order, len);
  }

  createP(result);
}
