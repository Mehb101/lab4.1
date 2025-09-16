
function formatFullName(firstName, lastName) {
    // let firstName = prompt("What is your first name?")
    // let lastName = prompt("What is your last name?")        i tried using a promt but idk if its what the lab wanted

    if(!firstName || !lastName)
    {
        return "Invalid name input";
    }
    else{

    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase()
    lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase()

    return lastName +", " + firstName;
    }
}

console.log(formatFullName('gulam mehboob', 'qureshi'));
console.log(formatFullName('', 'robert'));


function calculateTotalCost(price, quantity, taxRate){
    
    if (isNaN(price) || isNaN(quantity) || isNaN(taxRate) || typeof price!=='number'|| typeof quantity!=='number'|| typeof taxRate!=='number'){
        return "Invalid input"
    }
    else {
    let totalCost = (price * quantity) * (1 + taxRate);
    return totalCost;
    }
}

console.log(calculateTotalCost(100, 3, 0.1));
console.log(calculateTotalCost(100, 'a', 0.15));
console.log(calculateTotalCost('100', 3, 0.15));


function checkEligibility(age, isEmployed){

    if (age>18 && isEmployed){
        return "They are eligible"
    }
    else if(age>18 && !isEmployed){
        return "They are conditionally eligible"
    }
    else {
        return "They are not eligible"
    }

}

console.log(checkEligibility(19,true));
console.log(checkEligibility(20,false));
console.log(checkEligibility(17,true));
console.log(checkEligibility(18,false));


function calculateTotalCostDiscount(price, quantity, taxRate, discount){
    
    if (isNaN(price) || isNaN(quantity) || isNaN(taxRate)|| typeof price!=='number'|| typeof quantity!=='number'|| typeof taxRate!=='number'){
        return "Invalid input"
    }
    let totalCost = (price * quantity)
    if (discount!== undefined && (isNaN(discount)|| typeof discount!=='number')){
        return "invalid input"
            
        }
    else if (discount!== undefined){
        totalCost = (totalCost - discount)* (1 + taxRate)
    }
    else {
        totalCost = totalCost * (1 + taxRate);
    }

    return totalCost;
    
}

console.log(calculateTotalCostDiscount(100, 3, 0.1, 10));
console.log(calculateTotalCostDiscount(100, 3, 0.1));
console.log(calculateTotalCostDiscount(100, 3, 0.1, 'a'));
console.log(calculateTotalCostDiscount(100, 3, 0.1, '10'));
