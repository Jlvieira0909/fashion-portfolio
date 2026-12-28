import HomePage from "./components/HomePage";
import { LanguageProvider } from "./i18n/LanguageContext";

export default function Home() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
}
