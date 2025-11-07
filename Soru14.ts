// Soru 14: Rekürsif Tipler (Recursive Types)
// T extends object ? : Eğer T bir nesne ise (veya dizi)...
// { readonly [K in keyof T]: DeepReadonly<T[K]> } : Özellikleri readonly yap ve değeri rekürsif olarak DeepReadonly yap.
// : T : Değilse (primitive tip ise) T'nin kendisini döndür.
type DeepReadonly<T> = T extends object ? {
    readonly [K in keyof T]: DeepReadonly<T[K]>;
} : T;

// Test kodları (Hatasız derlenmeli):
interface Settings {
    theme: string;
    user: {
        id: number;
        preferences: {
            notifications: boolean;
        }
    }
}

type ReadonlySettings = DeepReadonly<Settings>;
/* ReadonlySettings tipinde, hem theme hem de user.preferences.notifications değiştirilemez. */
const config: ReadonlySettings = {
    theme: "dark",
    user: {
        id: 1,
        preferences: {
            notifications: true
        }
    }
};

console.log(`Tema: ${config.theme}`); // Çıktı: Tema: dark
console.log(`Bildirimler: ${config.user.preferences.notifications}`); // Çıktı: Bildirimler: true

// Aşağıdaki satırlar artık derleme hatası verir (istenilen davranış):
// config.user.preferences.notifications = false;
// config.theme = "light";