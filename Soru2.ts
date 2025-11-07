// Soru 2: Tip Koruyucuları (Type Guards)

// Vehicle Tipi Tanımlanıyor
type Vehicle = Car | Truck;

class Car {
    drive(): string {
        return "Araba sürülüyor.";
    }
}

class Truck {
    loadCargo(amount: number): string {
        return `${amount} ton yük yükleniyor.`;
    }
}

function useVehicle(vehicle: Vehicle) {
    /* ??? */
    // 'loadCargo' metodu sadece Truck sınıfında olduğu için 'in' operatörü ile kontrol ediyoruz.
    if ('loadCargo' in vehicle) {
        // Bu blokta, 'vehicle' tipi otomatik olarak Truck olarak daraltılır (narrowing).
        console.log(vehicle.loadCargo(10));
    } else {
        // Aksi halde, 'vehicle' tipi Car olarak daraltılır.
        console.log(vehicle.drive());
    }
}

// Test kodları:
const myCar = new Car();
const myTruck = new Truck();

useVehicle(myCar);   // Beklenen Çıktı: Araba sürülüyor.
useVehicle(myTruck);  // Beklenen Çıktı: 10 ton yük yükleniyor.