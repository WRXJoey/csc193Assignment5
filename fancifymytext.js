function fancyMyText() {
    document.getElementById('inputText').style.fontSize='4em';
    
}
function handleRadioChange(event){
    const isChecked = event.target.checked;
    if(isChecked && event.target.id === 'fancyRadio'){
        document.getElementById('inputText').style.fontWeight='bold';
        document.getElementById('inputText').style.color="blue";
        document.getElementById('inputText').style.textDecoration = "underline";
    } else if(isChecked && event.target.id === 'boringBetty'){
        document.getElementById('inputText').style.fontWeight='normal';
        document.getElementById('inputText').style.color="black";
        document.getElementById('inputText').style.textDecoration = "none";
    }
}


function mooButton(){
    const text = document.getElementById('inputText');
    let parts = text.value.toUpperCase().split(".");
    let result = "";

    for (let i = 0; i < parts.length; i++) {
        let str = parts[i].trim();
        if (str.length > 0) {
            result += str + " MOO. ";
        }
    }
    text.value = result.trim();
}