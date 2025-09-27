function analyzeSentence(sentence) {
  // Initialize counters
  let length = 0;
  let words = 1; // assume at least one word before the final '.'
  let vowels = 0;

  // Define vowels set
  const vowelSet = "aeiouAEIOU";

  // Loop through each character
  for (let i = 0; i < sentence.length; i++) {
    let ch = sentence[i];
    length++;

    if (ch === " ") {
      words++;
    }

    if (vowelSet.includes(ch)) {
      vowels++;
    }
  }

  console.log("Length of sentence:", length);
  console.log("Number of words:", words);
  console.log("Number of vowels:", vowels);
}

// Example usage:
analyzeSentence("Today is a very long day.");
