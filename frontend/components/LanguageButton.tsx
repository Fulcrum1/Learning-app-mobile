import Flag from "react-native-flags";
import { Button } from "@react-navigation/elements";
import { useLanguage } from "@/providers/language-provider";

export default function LanguageButton() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      onPress={toggleLanguage}
      style={{ backgroundColor: "transparent" }}
    >
      <Flag code={language === "en" ? "GB" : "JP"} size={32} />
    </Button>
  );
}