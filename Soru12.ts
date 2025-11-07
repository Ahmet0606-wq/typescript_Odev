// Soru 12: infer ile Fonksiyon Dönüş Tipi
// T extends (...args: any[]) => infer R : Eğer T bir fonksiyon ise (herhangi bir argüman alan),
// dönüş tipini R olarak çıkar.
// ? R : Dönüş tipini (R) döndür.
// : never : Fonksiyon değilse (bu örnekte) never döndür.
type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// Test kodları (Hatasız derlenmeli):
const func1 = () => 42;
type R1 = GetReturnType<typeof func1>; // R1 = number

function func2(a: number): string { return a.toString(); }
type R2 = GetReturnType<typeof func2>; // R2 = string

const result1: R1 = 100;
const result2: R2 = "return";

console.log(`R1 Tipi: ${typeof result1}`); // Çıktı: R1 Tipi: number
console.log(`R2 Tipi: ${result2}`);        // Çıktı: R2 Tipi: return