/** サブパス公開でも動くよう、public/ 配下のパスに base を付ける */
export function withBase(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}
