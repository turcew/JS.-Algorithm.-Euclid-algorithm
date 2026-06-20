function euclidAlgorythm(num1, num2) {
  num1 = Math.round(num1);
  num2 = Math.round(num2);

  if (num1 === 0 || num2 === 0) {
    throw new Error("Numbers are less or equal to 0");
  }

  let res;
  const start = Date.now();
  while (true) {
    res = num1 % num2;
    if (res === 0) {
      console.log(`while done in ${Date.now() - start} ms`);
      return num2;
    }
    num1 = num2;
    num2 = res;
  }
}

try {
  console.log(euclidAlgorythm(42504575442, 69578148));
} catch (error) {
  console.log(error.message);
}
