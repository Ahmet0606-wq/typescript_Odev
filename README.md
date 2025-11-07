**Oluşturan:** [Ahmet Buğra Öner ](https://github.com/Ahmet0606-wq/typescript_Odev.git)

# 📚 TypeScript Ödev - 3 Çözümleri

Bu depo, TypeScript dersi kapsamında verilen 3. Ödev'in 20 sorusunun çözümlerini içermektedir. Ödev, iki ana aşamadan oluşmaktadır:
1.  **Aşama 1 (Runtime Çıktılı):** Belirli bir `console.log` çıktısı alabilmek için gerekli fonksiyon, sınıf ve metot implementasyonları.
2.  **Aşama 2 (Derleme Hatası Giderme):** Yalnızca tip (type) veya interface tanımları yapılarak derleyicinin verdiği hataların giderilmesi.

Tüm çözümler, ödev talimatlarına uygun olarak ayrı `.ts` dosyalarında bulunmaktadır. Dosya adlarına tıklayarak doğrudan ilgili çözüm koduna ulaşabilirsiniz.

---

## 💻 Aşama 1 Soruları: Runtime Çıktılı

Bu bölümdeki çözümler (`Soru1.ts` - `Soru10.ts`), beklenen ekran çıktılarını (`console.log`) sağlayacak şekilde fonksiyon, sınıf veya metot implementasyonunu içermektedir.

| Dosya | Soru Başlığı | Amaç ve Açıklama |
| :--- | :--- | :--- |
| **[Soru1.ts](./Soru1.ts)** | **Jenerik Dizi Birleştirme** | İki farklı tipten diziyi tek bir dizide birleştiren jenerik bir fonksiyon (`mergeArrays`) implementasyonu. |
| **[Soru2.ts](./Soru2.ts)** | **Tip Koruyucuları (Type Guards)** | `in` operatörünü kullanarak `Car` ve `Truck` sınıfları arasında tip daraltma (narrowing) yapan `useVehicle` fonksiyonu. |
| **[Soru3.ts](./Soru3.ts)** | **Sınıf ve Erişim Belirleyiciler** | `private` erişim belirleyicisi ile `logHistory` dizisini dışarıdan erişime kapatan `Logger` sınıfının implementasyonu. |
| **[Soru4.ts](./Soru4.ts)** | **keyof ile Jenerik Fonksiyon** | Bir nesne ve o nesnenin bir anahtarını tip güvenli bir şekilde alan (`getProperty`) fonksiyonunun yazılması. |
| **[Soru5.ts](./Soru5.ts)** | **Fonksiyon Aşırı Yüklemesi (Overloading)** | ID ile tek kullanıcı, isimle kullanıcı dizisi döndüren, aşırı yüklenmiş (`overloaded`) `search` fonksiyonu. |
| **[Soru6.ts](./Soru6.ts)** | **Jenerik Sınıf Implementasyonu** | Anahtar ve değer tipi jenerik olan bir `MemoryCache<K, V>` sınıfının implementasyonu. |
| **[Soru7.ts](./Soru7.ts)** | **Partial ile Güncelleme Fonksiyonu** | `Partial<User>` kullanarak güncellemeyi kabul eden ve sonucu `Readonly<User>` olarak döndüren `updateUser` fonksiyonu. |
| **[Soru8.ts](./Soru8.ts)** | **Rest Parametreleri** | Gelen tüm sayısal parametreleri toplayan `sum` fonksiyonunun rest parametreleri (`...numbers: number[]`) kullanılarak implementasyonu. |
| **[Soru9.ts](./Soru9.ts)** | **Soyut Sınıf (Abstract Class)** | `getArea` soyut metoduna sahip `Shape` sınıfından türeyen ve $\pi \times r^2$ alanını hesaplayan `Circle` sınıfı. |
| **[Soru10.ts](./Soru10.ts)** | **Statik Özellikler ve Metotlar** | Statik `PI` özelliğine ve statik `calculateCircumference` metoduna sahip `MathHelper` sınıfı. |

---

## 🎯 Aşama 2 Soruları: Derleme Hatası Giderme

Bu bölümdeki çözümler (`Soru11.ts` - `Soru20.ts`), sadece gelişmiş tip mekanizmaları kullanılarak derleme hatalarını gideren **yalnızca tip tanımlarını** içermektedir.

| Dosya | Soru Başlığı | Amaç ve Çözüm Yaklaşımı |
| :--- | :--- | :--- |
| **[Soru11.ts](./Soru11.ts)** | **Koşullu Tipler (Conditional Types)** | Bir `Promise` içindeki tipi çözen (`UnwrapPromise<T>`) koşullu tip tanımı. |
| **[Soru12.ts](./Soru12.ts)** | **infer ile Fonksiyon Dönüş Tipi** | `infer` anahtar kelimesini kullanarak bir fonksiyonun dönüş tipini çıkaran (`GetReturnType<T>`) tip tanımı. |
| **[Soru13.ts](./Soru13.ts)** | **Mapped Types ve Template Literals**| `id` gibi özellikleri `getId` gibi metot tiplerine dönüştüren (`CreateGetters<T>`) mapped tipi tanımı. |
| **[Soru14.ts](./Soru14.ts)** | **Rekürsif Tipler (Recursive Types)** | İç içe nesneleri de `readonly` yapan (`DeepReadonly<T>`) rekürsif tip tanımı. |
| **[Soru15.ts](./Soru15.ts)** | **Mapped Types ile Filtreleme** | Değeri belirli bir tipe uyan özellikleri seçen (`PickByValueType<T, V>`) mapped tipi. |
| **[Soru16.ts](./Soru16.ts)** | **Nominal Tipleme (Branded Types)** | Aynı temel tipe (string) sahip olmalarına rağmen birbirine atanamayan nominal tipler (`UserID`, `PostID`) oluşturma. |
| **[Soru17.ts](./Soru17.ts)** | **Dağılmış Koşullu Tipler (Distributive Conditionals)** | Bir Union tipinden, belirli bir tipe atanabilen elemanları kaldıran (`FilterUnion<T, U>`) dağılmış koşullu tip. |
| **[Soru18.ts](./Soru18.ts)** | **infer ile Fonksiyon Parametresi** | Bir fonksiyonun son parametresinin tipini çıkaran (`LastParameter<T>`) tip tanımı. |
| **[Soru19.ts](./Soru19.ts)** | **infer ile Dizi Elemanı Tipi** | Eğer tip bir dizi ise eleman tipini, değilse kendisini döndüren (`Flatten<T>`) tip tanımı. |
| **[Soru20.ts](./Soru20.ts)** | **Template Literal Parsing (Rekürsif)**| `/users/:id` gibi bir route stringini `{ id: string }` gibi bir parametre nesnesine dönüştüren rekürsif tip tanımı. |

---

**Teslim Notu:** Bu repo, belirtilen tarihte teslim edilmek üzere halka açık (public) olarak hazırlanmıştır.

---

Artık hem kod çözümleriniz hem de harika bir `README.md` dosyanız hazır! Başka bir kontrol veya düzenleme yapmamı ister misiniz?