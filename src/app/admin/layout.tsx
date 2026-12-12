export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Admin uses its own minimal chrome (no public header/footer)
  return <>{children}</>;
}
