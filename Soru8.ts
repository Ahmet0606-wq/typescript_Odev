// Soru 8: Rest Parametreleri

function sum(...numbers: number[]): number {
    // Rest parametreler, numbers adında bir dizi olarak alınır.
    return numbers.reduce((total, num) => total + num, 0);
}

// Test kodları:
console.log(`Toplam 1: ${sum(1, 2, 3)}`);       // Beklenen Çıktı: Toplam 1: 6
console.log(`Toplam 2: ${sum(10, 20, 30, 40)}`); // Beklenen Çıktı: Toplam 2: 100
console.log(`Toplam 3: ${sum(5)}`);             // Beklenen Çıktı: Toplam 3: 5
console.log(`Toplam 4: ${sum()}`);              // Beklenen Çıktı: Toplam 4: 0