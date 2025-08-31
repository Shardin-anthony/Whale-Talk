const input = "We sell sea shells by the sea shore" // input sentence here
const vowels = ['a', 'e', 'i', 'o', 'u'];
var resultArray = [];

for (let i = 0; i < input.length; i++) {
    let sentence = input[i];
    
    if (sentence === 'e')
        resultArray.push(sentence)

    if (sentence === 'u')
        resultArray.push(sentence)


    for (let j = 0; j < vowels.length; j++) {
        let letters = vowels[j];
     


    if (sentence === letters) 
      resultArray.push(letters)



    }
}

var resultString = resultArray.join("").toUpperCase()
    console.log(resultString)
