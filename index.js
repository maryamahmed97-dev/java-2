// let fanStatues = false;
// let fanSpeed = 0;

// function openFan() {
//   fanStatues = true;
//   fanSpeed = 1;
//   console.log(`fan Statues is open & fan speed is  1`);
// }
// function closeFan() {
//   fanStatues = false;
//   fanSpeed = 0;
//   console.log(`fan Statues is closed`);
// }
// function toggleFan() {
//   if (fanStatues == false) {
//     openFan();
//   } else {
//     closeFan();
//   }
// }

// function increaseSpeed() {
//   if (fanSpeed < 5 && fanStatues == true) {
//     fanSpeed += 1;
//     console.log(`fanSpeed is:` + fanSpeed);
//   }
// }
// function decreaseSpeed() {
//   if (fanSpeed > 1 && fanStatues == true) {
//     fanSpeed -= 1;
//     console.log(`Fan Speed is: ` + fanSpeed);
//   }
// }
// ***********************************
// let fanStatues = false;
// let fanSpeed = 0;

// function pullTherope() {
//   if (fanStatues == false) {
//     fanStatues = true;
//     fanSpeed = 1;
//     console.log(`fan Statue is open`);
//   } else if (fanStatues == true && fanSpeed < 3) {
//     fanSpeed += 1;
//     console.log(`Fan Speed is:` + fanSpeed);
//   } else {
//     fanSpeed = 0;
//     fanStatues = false;
//     console.log(`fan is closed`);
//   }
// }

// Exam Grader

// let Status = 0;

// function studentDegree() {
//   let score = +prompt(`enter the degree`);
//   let attendance = confirm("attendance is good");
//   let finalScore = score;

//   if (attendance == true) {
//     finalScore += 3;
//   }
//   if (finalScore > 100) {
//     finalScore = 100;
//   }

//   let grade;
//   let Status;

//   if (finalScore >= 85) {
//     grade = "A";
//   } else if (score >= 75 && score < 85) {
//     grade = "B";
//   } else if (score >= 65 && score < 75) {
//     grade = "C";
//   } else if (score >= 50 && score < 65) {
//     grade = "D";
//   } else {
//     grade = "F";
//   }

//   if (finalScore >= 50) {
//     Status = "Pass";
//   } else {
//     Status = "Fail";
//   }

//   console.log(`final score is:` + finalScore);
//   console.log(`Grade :` + grade);
//   console.log(`Status:` + Status);
// }

// *********************************

// Mobile recharge
// let service;
// let vat;
// function amountCost() {
//   let finalCost = +prompt("Enter amount");
//   service = (2 / 100) * finalCost;
//   finalCost += service;
//   vat = (14 / 100) * finalCost;
//   finalCost += vat;
//   console.log(`Final Cost is:` + finalCost);
//   console.log(vat);
//   console.log(service);
// }
// amountCost();

// ***********************************

// fuel cost

// function newFuel() {
//   let liters = +prompt("enter liters");
//   let literCost = liters * 12;
//   let payingCash = confirm("هل تدفع نقدى");
//   let discount;
//   let vat;
//   let finalCost = literCost;

//   if (payingCash == true) {
//     discount = (5 / 100) * literCost;
//     finalCost = discount - finalCost;
//   }

//   vat = (14 / 100) * finalCost;
//   finalCost += vat;
//   console.log(`Discount is:` + discount);
//   console.log(`Vat is :` + vat);
//   console.log(`Final Cost is :` + finalCost);
// }
// newFuel();

// **************************************************

// currency Exchange

function usdExchange() {
  let numberOfUSD = +prompt("enter USD amount");
  let usdRate = numberOfUSD * 48;
  let commission;
  let finalCost = usdRate;
  commission = (3 / 100) * finalCost;
  finalCost -= commission;

  console.log(`FInal COst is:` + finalCost);
}
