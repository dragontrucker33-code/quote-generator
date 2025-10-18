    'use strict'

    
    let quote = document.querySelector('.quote');
    let author = document.querySelector('.author');
    const btn = document.querySelector('.btn');


    const getQuote = function(){
        fetch('https://thequoteshub.com/api/')
        .then(res => res.json())
        .then(q=>{
            quote.textContent = q.text;
            author.textContent = q.author;
        })
    }
            
    window.addEventListener('load',getQuote);
    btn.addEventListener('click',getQuote);
    