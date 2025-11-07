// Soru 11: Koşullu Tipler (Conditional Types)
// T extends Promise<infer U> : Eğer T bir Promise ise, içindeki tipi U olarak çıkar.
// ? U : Eğer bir Promise ise U'yu (içindeki tipi) döndür.
// : T : Değilse T'nin kendisini döndür.
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

// Test kodları (Hatasız derlenmeli):
type T1 = UnwrapPromise<Promise<number>>; // T1 = number
type T2 = UnwrapPromise<string>;         // T2 = string

const n: T1 = 5;
const s: T2 = "hello";

console.log(n); // Çıktı: 5
console.log(s); // Çıktı: hello