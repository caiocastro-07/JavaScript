function temTodasPar(str) {
  const freq = {};
  for (const ch of str) {
    if (ch === ' ') continue; // ignora espaços
    freq[ch] = (freq[ch] || 0) + 1;
  }
  for (const count of Object.values(freq)) {
    if (count % 2 !== 0) return "N";
  }
  return "S";
}

console.log(temTodasPar("this is thee")); // "N" (t=2, h=2, i=2, s=2, e=2... mas ' ' é ignorado)   