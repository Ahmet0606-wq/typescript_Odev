// Soru 9: Soyut Sınıf (Abstract Class)

abstract class Shape {
    // Türeyen sınıfların uygulaması gereken soyut metot.
    abstract getArea(): number;

    // Ortak bir metot
    getInfo(): string {
        return "Bu bir geometrik şekildir.";
    }
}

class Circle extends Shape {
    constructor(private radius: number) {
        super();
    }

    // Soyut metot implementasyonu. Alan = Pi * r^2
    getArea(): number {
        // Math.PI kullanılabilir
        return Math.PI * this.radius ** 2;
    }
}

// Test kodları:
const myCircle = new Circle(5);
const area = myCircle.getArea();

console.log(myCircle.getInfo());      // Beklenen Çıktı: Bu bir geometrik şekildir.
console.log(`Çevre: ${area.toFixed(2)}`); // Beklenen Çıktı: Çevre: 78.54
// const myShape = new Shape(); // Bu satır derleme hatası vermelidir (Abstract sınıf örneklendirilemez).