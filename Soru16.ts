// Soru 16: Nominal Tipleme (Branded Types)

// Markalama Tipi: T: Temel Tip (string), U: Marka Adı (örneğin "UserID")
type Brand<T, U> = T & { __brand: U };

// Yeni Nominal Tipler
type UserID = Brand<string, "UserID">;
type PostID = Brand<string, "PostID">;

// Test kodları (Hatasız derlenmeli):
const userId: UserID = "user-123" as UserID;
const postId: PostID = "post-456" as PostID;

function logUserId(id: UserID) {
    console.log(`Kullanıcı ID: ${id}`);
}

logUserId(userId); // Çıktı: Kullanıcı ID: user-123

// logUserId(postId); // Bu satır derleme hatası vermelidir (PostID, UserID'ye atanamaz).
console.log(`Post ID: ${postId}`); // Çıktı: Post ID: post-456