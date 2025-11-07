// Soru 7: Partial ile Güncelleme Fonksiyonu

interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

// Mevcut kullanıcıyı ve güncelleme verilerini alır, yeni, salt okunur kullanıcıyı döndürür.
function updateUser(
    currentUser: User,
    updates: Partial<User>
): Readonly<User> {
    // Object.assign ile mevcut nesneyi güncellemelerle birleştirir.
    const updatedUser = Object.assign({}, currentUser, updates);

    // TypeScript'te Readonly<> bir wrapper olmadığı için,
    // döndürdüğümüz değerin tipini Readonly<User> olarak belirtmek yeterlidir.
    return updatedUser as Readonly<User>;
}

// Test kodları:
const initialUser: User = {
    id: 1,
    name: "Emre",
    email: "emre@example.com",
    isActive: true
};

const updatedData = {
    name: "Emre Aksoy",
    isActive: false
};

const finalUser = updateUser(initialUser, updatedData);

console.log(finalUser);
/* Beklenen Çıktı:
{
  id: 1,
  name: 'Emre Aksoy',
  email: 'emre@example.com',
  isActive: false
}
*/
// finalUser.id = 2; // Bu satır, Readonly<User> olduğu için derleme hatası vermelidir.