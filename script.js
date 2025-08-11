const form =document.querySelector('form')


form.addEventListener('submit', function(e){
    e.preventDefault()
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const result = document.querySelector('.result')

    
    const bmi =  (weight / ((height * height) / 10000)).toFixed(2)
    
    let category = '';
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal weight';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';


    if(height<=0||isNaN(height)){
        result.innerHTML = 'please give a valid height'
    }
    if (weight<=0||isNaN(weight)) {
        result.innerHTML = `please give a valid weight`
    }
    result.innerHTML = `your Bmi is ${bmi} ${category}`
    height = 0;
})


function one(){

    two()
    console.log('one')
}

function two(){

    three()
    console.log('two')
}

function three(){
console.log('three')
}

one()
two()
three()