// Soru 17: Dağılmış Koşullu Tipler (Distributive Conditionals)

// T extends U ? never : T
// T bir Union olduğunda, koşul her bir elemana dağılır.
// Eğer eleman U'ya atanabiliyorsa (T extends U), tipi kaldır (never).
// Değilse, tipi tut (T).
type FilterUnion<T, U> = T extends U ? never : T;

// Test kodları (Hatasız derlenmeli):
type MixedUnion = string | number | boolean | null;
type Filtered = FilterUnion<MixedUnion, number | string>; // boolean | null

const b: Filtered = true;
const n: Filtered = null;

console.log(`Boolean: ${b}`); // Çıktı: Boolean: true
console.log(`Null: ${n}`);    // Çıktı: Null: null

// const s: Filtered = "text"; // Hata vermelidir (string elendi).
// const num: Filtered = 10;   // Hata vermelidir (number elendi).