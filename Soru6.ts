// Soru 6: Jenerik Sınıf Implementasyonu
// K: Anahtarın tipi (key), V: Değerin tipi (value)
class MemoryCache<K, V> {
    private cache = new Map<K, V>();

    public set(key: K, value: V): void {
        this.cache.set(key, value);
    }

    public get(key: K): V | undefined {
        return this.cache.get(key);
    }

    public clear(): void {
        this.cache.clear();
    }

    public size(): number {
        return this.cache.size;
    }
}

// Test kodları:
const stringCache = new MemoryCache<string, string>();
stringCache.set("name", "TypeScript");
stringCache.set("type", "Jenerik Sınıf");

console.log(`Name: ${stringCache.get("name")}`); // Beklenen Çıktı: Name: TypeScript
console.log(`Size: ${stringCache.size()}`);      // Beklenen Çıktı: Size: 2

const numberCache = new MemoryCache<number, number>();
numberCache.set(1, 100);

console.log(`Key 1: ${numberCache.get(1)}`);     // Beklenen Çıktı: Key 1: 100

stringCache.clear();
console.log(`Clear Sonrası Size: ${stringCache.size()}`); // Beklenen Çıktı: Clear Sonrası Size: 0