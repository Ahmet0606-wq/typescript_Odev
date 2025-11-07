// Soru 5: Fonksiyon Aşırı Yüklemesi (Overloading)

interface User {
    id: number;
    name: string;
    isActive: boolean;
}

const users: User[] = [
    { id: 1, name: "Ali", isActive: true },
    { id: 2, name: "Ayşe", isActive: false },
    { id: 3, name: "Ali", isActive: true }
];

// 1. Aşırı Yükleme İmzası: ID ile arama (tek kullanıcı döndürür)
function search(id: number): User | undefined;
// 2. Aşırı Yükleme İmzası: İsim ile arama (kullanıcı dizisi döndürür)
function search(name: string): User[];

// Fonksiyon Implementasyonu
function search(query: number | string): User | User[] | undefined {
    if (typeof query === 'number') {
        // ID ile arama
        return users.find(user => user.id === query);
    } else {
        // İsim ile arama
        return users.filter(user => user.name === query);
    }
}

// Test kodları:
const userById = search(2);
console.log("ID 2:");
console.log(userById);
/* Beklenen Çıktı:
ID 2:
{ id: 2, name: 'Ayşe', isActive: false }
*/

const usersByName = search("Ali");
console.log("\nİsim Ali:");
console.log(usersByName);
/* Beklenen Çıktı:
İsim Ali:
[
  { id: 1, name: 'Ali', isActive: true },
  { id: 3, name: 'Ali', isActive: true }
]
*/