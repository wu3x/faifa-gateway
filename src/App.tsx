import { Component, type ReactNode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { LanguageProvider } from "./contexts/LanguageContext";

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center text-foreground">
        <h1 className="text-2xl font-bold">حدث خطأ غير متوقع</h1>
        <p className="text-muted-foreground">أعد تحميل الصفحة، وإذا استمر الخطأ جرّب بعد قليل.</p>
        <button className="rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground" onClick={() => window.location.reload()}>إعادة التحميل</button>
      </main>
    );
  }
}

const App = () => (
  <ErrorBoundary>
    <LanguageProvider>
      <Toaster />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </HashRouter>
    </LanguageProvider>
  </ErrorBoundary>
);

export default App;
