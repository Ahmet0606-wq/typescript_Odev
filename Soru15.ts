// Soru 15: Mapped Types ile Filtreleme
// { [K in keyof T as T[K] extends V ? K : never]: T[K] }
// T[K] extends V ? K : never : Eğer T'deki K anahtarının değeri V tipine atanabiliyorsa (extends), anahtarı K olarak tut; değilse anahtarı kaldır (never).
type PickByValueType<T, V> = {
    [K in keyof T as T[K] extends V ? K : never]: T[K]
};

// Test kodları (Hatasız derlenmeli):
interface Data {
    id: number;
    username: string;
    isVerified: boolean;
    createdAt: Date;
}

type StringProps = PickByValueType<Data, string>; // { username: string }
type BooleanProps = PickByValueType<Data, boolean>; // { isVerified: boolean }

const userNames: StringProps = { username: "coder" };
const userFlags: BooleanProps = { isVerified: true };

console.log(`Username: ${userNames.username}`);   // Çıktı: Username: coder
console.log(`Is Verified: ${userFlags.isVerified}`); // Çıktı: Is Verified: true

// const invalid: StringProps = { isVerified: false }; // Hata vermelidir.