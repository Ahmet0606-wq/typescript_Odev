// Soru 10: Statik Özellikler ve Metotlar

class MathHelper {
    // Statik Özellik
    static readonly PI: number = 3.14159;

    // Statik Metot: Çevre = 2 * PI * r
    static calculateCircumference(radius: number): number {
        return 2 * MathHelper.PI * radius;
    }

    // Statik metot ve özellikler, sınıfın örneği oluşturulmadan çağrılabilir.
}

// Test kodları:
const radius = 10;
const circumference = MathHelper.calculateCircumference(radius);

console.log(`PI Değeri: ${MathHelper.PI}`); // Beklenen Çıktı: PI Değeri: 3.14159
console.log(`Yarıçap ${radius} için Çevre: ${circumference.toFixed(3)}`); // Beklenen Çıktı: Yarıçap 10 için Çevre: 62.832

// const helper = new MathHelper(); 
// helper.calculateCircumference(5); // Bu derleme hatası vermelidir (Statik olmayan metot çağrısı).