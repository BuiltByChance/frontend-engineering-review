import {amount} from './price.js';
const output = document.querySelector('#total');
output.textContent = (amount(1250,3)/100).toFixed(2)+' 元';
