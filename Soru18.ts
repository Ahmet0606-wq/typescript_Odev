// Soru 18: infer ile Fonksiyon Parametresi

// T extends (...args: [...infer P, infer L]) => any
// ...infer P : Önceki parametreleri bir dizi (P) olarak çıkar.
// infer L : Son parametreyi L olarak çıkar.
// ? L : Son parametrenin tipini (L) döndür.
// : never : Fonksiyon değilse veya parametresi yoksa never döndürür.
type LastParameter<T> = T extends (...args: [...infer P, infer L]) => any ? L : never;

// Test kodları (Hatasız derlenmeli):
function logInfo(name: string, age: number, isActive: boolean): void {}

type LastParam1 = LastParameter<typeof logInfo>; // LastParam1 = boolean

function getSum(a: number, b: number): number { return a + b; }
type LastParam2 = LastParameter<typeof getSum>; // LastParam2 = number

const p1: LastParam1 = false;
const p2: LastParam2 = 99;

console.log(`Param 1 Tipi: ${typeof p1}`); // Çıktı: Param 1 Tipi: boolean
console.log(`Param 2 Değeri: ${p2}`);      // Çıktı: Param 2 Değeri: 99