import Header from "./Header";

function Layout({ children, left, right, centered = true }) {
  return (
    <div className="min-h-svh flex flex-col">
      <Header left={left} right={right} />

      <main
        className={`flex-1 flex flex-col items-center ${centered ? "justify-center" : ""} p-6 text-center`}
      >
        {children}
      </main>
    </div>
  );
}

export default Layout;
