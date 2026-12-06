import AppRoutes from "./routes/index";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <AppRoutes />
    </>
  );
}
