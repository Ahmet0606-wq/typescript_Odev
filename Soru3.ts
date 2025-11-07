// Soru 3: Sınıf ve Erişim Belirleyiciler

class Logger {
    // logHistory'nin dışarıdan erişimini engellemek için private olarak tanımlanır.
    private logHistory: string[] = [];

    // Yeni bir mesajı logHistory'ye ekleyen public metot.
    public log(message: string): void {
        const timestamp = new Date().toISOString();
        const fullMessage = `[${timestamp}] ${message}`;
        this.logHistory.push(fullMessage);
        console.log(`LOG: ${message}`);
    }

    // Yalnızca logHistory'nin bir kopyasını döndürerek dışarıdan okunmasını sağlayan metot.
    public getHistory(): ReadonlyArray<string> {
        // Orijinal private dizinin değiştirilmesini engellemek için ReadonlyArray döndürülür.
        return this.logHistory;
    }
}

// Test kodları:
const logger = new Logger();

logger.log("Uygulama başlatılıyor...");  // Beklenen Çıktı: LOG: Uygulama başlatılıyor...
logger.log("Kullanıcı girişi başarılı."); // Beklenen Çıktı: LOG: Kullanıcı girişi başarılı.

const history = logger.getHistory();
console.log("\nLog Geçmişi:");
history.forEach(log => console.log(log));
/* Beklenen Çıktı:
Log Geçmişi:
[YYYY-MM-DDTHH:MM:SS.sssZ] Uygulama başlatılıyor...
[YYYY-MM-DDTHH:MM:SS.sssZ] Kullanıcı girişi başarılı.
(Tarih/saat değişkenlik gösterecektir)
*/

// Aşağıdaki satır, logHistory private olduğu için derleme hatası vermelidir (hata vermediğini varsayarak test ediyoruz).
// console.log(logger.logHistory);