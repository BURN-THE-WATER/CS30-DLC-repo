// Project Title
// Your Name
// Date
//


function factorial(num) {
  if (BigInt(num)===0n) {
    return 1n;
  }

  else {
    return BigInt(num) * factorial(BigInt(num)-1n);
  }
}

while (true) {
  console.log(factorial(9000));
}