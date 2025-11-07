// Soru 20: Template Literal Parsing (Rekürsif)

// Params: Şu ana kadar çıkarılmış parametreleri tutan nesne tipi. Varsayılanı {}
// T: Kalan yol (route) stringi.
type ParseRouteParams<T extends string, Params extends Record<string, unknown> = {}> =
    // 1. Durum: String Başında Parametre Var (örneğin /:param/...)
    T extends `${string}/:${infer Param}/${infer Rest}`
    ? ParseRouteParams<Rest, Params & Record<Param, string>> // Kalanı rekürsif olarak işle ve yeni parametreyi ekle.

    // 2. Durum: String Sonunda Parametre Var (örneğin .../:param)
    : T extends `${string}/:${infer Param}`
    ? Params & Record<Param, string> // Parametreyi ekle ve bitir.

    // 3. Durum: Parametre Yok
    : Params; // Parametre yoksa veya bittiyse birikmiş Params'ı döndür.

// Test kodları (Hatasız derlenmeli):
type Route1 = "/users/:id";
type Params1 = ParseRouteParams<Route1>; // Params1 = { id: string }

type Route2 = "/posts/:postId/comments/:commentId";
type Params2 = ParseRouteParams<Route2>;
// Params2 = { postId: string, commentId: string }

const p1: Params1 = { id: "123" };
const p2: Params2 = { postId: "abc", commentId: "xyz" };

console.log(`Params1 ID: ${p1.id}`); // Çıktı: Params1 ID: 123
console.log(`Params2 Comment ID: ${p2.commentId}`); // Çıktı: Params2 Comment ID: xyz