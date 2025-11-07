// Soru 4: keyof ile Jenerik Fonksiyon
// T nesne tipini temsil eder. K ise, T'nin anahtarlarından biri olmalıdır (keyof T).
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    // T[K], K anahtarına karşılık gelen değeri tip olarak döndürür.
    return obj[key];
}

// Test kodları:
interface Person {
    name: string;
    age: number;
    city: string;
}

const person: Person = {
    name: "Alice",
    age: 30,
    city: "New York"
};

const personName = getProperty(person, "name");
const personAge = getProperty(person, "age");

console.log(`İsim: ${personName}`); // Beklenen Çıktı: İsim: Alice
console.log(`Yaş: ${personAge}`);   // Beklenen Çıktı: Yaş: 30
console.log(typeof personName);     // Beklenen Çıktı: string
console.log(typeof personAge);      // Beklenen Çıktı: number