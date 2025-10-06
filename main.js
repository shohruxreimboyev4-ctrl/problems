// 1
let a1 = [1, 2, 3, 4];
let a2 = [3, 4, 5, 6];
let umumiy = [];
for (let i = 0; i < a1.length; i++) {
  for (let j = 0; j < a2.length; j++) {
    if (a1[i] === a2[j]) {
      umumiy.push(a1[i]);
    }
  }
}
console.log("1-masala:", umumiy.join(", "));

// 2
let sonlar = [1, 2, 2, 3, 3, 3, 4];
let engKoP = 0;
let son = 0;
for (let i = 0; i < sonlar.length; i++) {
  let san = 0;
  for (let j = 0; j < sonlar.length; j++) {
    if (sonlar[i] === sonlar[j]) san++;
  }
  if (san > engKoP) {
    engKoP = san;
    son = sonlar[i];
  }
}
console.log("2-masala:", son, "->", engKoP, "marta");

// 4
let arr = [1, 2, 3, 4, 5];
let k = 2;
for (let i = 0; i < k; i++) {
  let oxiri = arr[arr.length - 1];
  arr.pop();
  arr.unshift(oxiri);
}
console.log("4-masala:", arr.join(", "));

// 5
let mat = [
  [1, 2, 3],
  [4, 5, 6]
];
let natija = [];
for (let i = 0; i < mat[0].length; i++) {
  let qator = [];
  for (let j = 0; j < mat.length; j++) {
    qator.push(mat[j][i]);
  }
  natija.push(qator);
}
let matn = "";
for (let i = 0; i < natija.length; i++) {
  matn += "[" + natija[i].join(", ") + "]";
  if (i !== natija.length - 1) matn += ", ";
}
console.log("5-masala:", matn);

// 7
let soz = "leetcode";
let belgi = -1;
for (let i = 0; i < soz.length; i++) {
  let takror = 0;
  for (let j = 0; j < soz.length; j++) {
    if (soz[i] === soz[j]) takror++;
  }
  if (takror === 1) {
    belgi = soz[i];
    break;
  }
}
console.log("7-masala:", belgi);

// 8
let raqamlar = [1, 2, 3, 4, 5, 6];
let juft = [];
let toq = [];
for (let i = 0; i < raqamlar.length; i++) {
  if (raqamlar[i] % 2 === 0) juft.push(raqamlar[i]);
  else toq.push(raqamlar[i]);
}
console.log("8-masala: Juftlar:", juft.join(", "), "| Toqlar:", toq.join(", "));
