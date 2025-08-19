export default function MobileFrame({ children }) {
  return (
    <div className="app-center">
      <main className="mobile-frame">
        <div className="screen">{children}</div>
      </main>
    </div>
  );
}
