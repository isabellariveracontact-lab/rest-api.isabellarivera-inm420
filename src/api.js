console.log ("it's working :)")
let searchbox = document.querySelector(".search__box")
let button = document.querySelector(".search__button")
let wordoutput = document.querySelector(".word__output")
let meaningheader = document.querySelector(".meaning__header")
let meaningtext = document.querySelector(".meaning__text")
let exampleheader = document.querySelector(".example__header")
let exampletext = document.querySelector(".example__text")

const options = {
    method: 'GET',
	headers: {
        'x-rapidapi-key': 'ba8208fd70mshad30a8c480e1c76p17ee6ejsn1876f9a0e82d',
		'x-rapidapi-host': 'mashape-community-urban-dictionary.p.rapidapi.com'
	}
};
button.addEventListener("click", ()=>{
    let word = searchbox.value;
    
    fetch (`https://mashape-community-urban-dictionary.p.rapidapi.com/define?term=${word}`, options)
        .then(response => response.json())
        .then(response => {
            console.log(response)
            let term = response.list[0]

            wordoutput.innerHTML = word;

            meaningheader.innerHTML = "Meaning";
            meaningtext.innerHTML = term.definition;
            
            exampleheader.innerHTML = "Example";
            exampletext.innerHTML = term.example;
            
        })
        .catch(err => console.error (err));
})