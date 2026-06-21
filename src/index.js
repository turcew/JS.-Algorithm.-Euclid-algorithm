function euclidAlgorythm(num1, num2) {
  num1 = Math.round(num1);
  num2 = Math.round(num2);

  if (num1 === 0 || num2 === 0) {
    throw new Error("Numbers are less or equal to 0");
  }

  let res;
  res = num1 % num2;

  while (res !== 0) {
    num1 = num2;
    num2 = res;
    res = num1 % num2;
  }

  return num2;
}

try {
  const start = Date.now();
  console.log(euclidAlgorythm(42504575442, 69578148));
  console.log(`Done in ${Date.now() - start} ms`);
} catch (error) {
  console.log(error.message);
}
