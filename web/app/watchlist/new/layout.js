import AuthGuard from "../../components/AuthGuard";

export default function NewWatchlistLayout({ children }) {
  return <AuthGuard>{children}</AuthGuard>;
}