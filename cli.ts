#!/usr/bin/env node
const {Command} = require('commander'); 
const axios = require('axios'); 

const program = new Command(); 

program 
    .command('greet <name>')
    .action((name) => console.log(`Hello ${name}`))

program
.command('add <num1> <num2>')
.action((num1, num2) => console.log(`Sum: ${parseInt(num1) + parseInt(num2)}`))

program
.command('subtract <num1> <num2>')
.action((num1, num2) => console.log(`Difference: ${parseInt(num1) - parseInt(num2)}`))   

program
.command('multiply <num1> <num2>')
.action((num1, num2) => console.log(`Product: ${parseInt(num1) * parseInt(num2)}`))

program
.command('divide <num1> <num2>')
.action((num1, num2) => {
    if (parseInt(num2) === 0) {
        console.log('Error: Division by zero is not allowed.');
    } else {
        console.log(`Quotient: ${parseInt(num1) / parseInt(num2)}`);
    }
});

program 
.command("quote") 
.action(async () => {
    try{
        const res = await axios.get('https://official-joke-api.appspot.com/random_joke');
        console.log(res.data.setup + " " + res.data.punchline);   
    } catch (error) {
        console.log("error")
    }
})

program.parse();