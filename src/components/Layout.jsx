// Page wrapper: shared header + centered content card.
import Header from './Header';

export default function Layout({ title, children }) {
  return (
    <>
      <Header />
      <main className="container">
        {title && <h1 className="page-title">{title}</h1>}
        <div className="card">{children}</div>
      </main>
    </>
  );
}
