import AuthGuard from "../../../components/AuthGuard";

export default function EditWatchlistLayout({ children }) {
  return <AuthGuard>{children}</AuthGuard>;
}