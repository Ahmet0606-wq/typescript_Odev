// Soru 13: Mapped Types ve Template Literals
// [K in keyof T]: T'deki her özellik K için...
// `get${Capitalize<string & K>}`: Anahtarın başına 'get' ekle ve ilk harfini büyük yap.
// (): T[K]: Dönüş tipi, orijinal özelliğin tipidir.
type CreateGetters<T> = {
    [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K]
};

// Test kodları (Hatasız derlenmeli):
interface User {
    id: number;
    name: string;
    email: string;
}

type UserGetters = CreateGetters<User>;
/* UserGetters:
{
    getId: () => number;
    getName: () => string;
    getEmail: () => string;
}
*/
class UserProfile implements UserGetters {
    constructor(private user: User) { }

    getId = () => this.user.id;
    getName = () => this.user.name;
    getEmail = () => this.user.email;
}

const profile = new UserProfile({ id: 5, name: "Zeynep", email: "z@mail.com" });

console.log(`ID: ${profile.getId()}`);    // Çıktı: ID: 5
console.log(`Name: ${profile.getName()}`); // Çıktı: Name: Zeynep