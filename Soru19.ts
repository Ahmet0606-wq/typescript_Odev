// Soru 19: infer ile Dizi Elemanı Tipi

// T extends (infer U)[]
// Eğer T, (infer U)[] formatına uyuyorsa (yani bir dizi ise), eleman tipini U olarak çıkar.
// ? U : U'yu (eleman tipini) döndür.
// : T : Değilse T'yi (kendisini) döndür.
type Flatten<T> = T extends (infer U)[] ? U : T;

// Test kodları (Hatasız derlenmeli):
type A1 = Flatten<number[]>; // A1 = number
type A2 = Flatten<string>;   // A2 = string

const n: A1 = 10;
const s: A2 = "flat";

console.log(`Sayı: ${n}`);   // Çıktı: Sayı: 10
console.log(`Metin: ${s}`);  // Çıktı: Metin: flat
// const arr: A1 = [1, 2, 3]; // Hata vermelidir (A1 number tipindedir).