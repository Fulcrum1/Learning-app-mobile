import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pen, Plus } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import React, { useState } from "react";
import { useLanguage } from "@/providers/language-provider";
import {
  StyleSheet,
  Modal,
  Pressable,
  TextInput,
  useColorScheme,
} from "react-native";
import { secureFetch } from "@/lib/api/secure-fetch";

type AddMode = "single" | "bulk";
type Word = {
  id: string;
  word: string;
  translation: string;
};

export function ModalWord({
  type,
  word,
}: {
  type: "add" | "edit";
  word?: Word;
}) {
  const { language } = useLanguage();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [wordInput, setWordInput] = useState(word?.word || "");
  const [translationInput, setTranslationInput] = useState(
    word?.translation || "",
  );
  const [bulkText, setBulkText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [addMode, setAddMode] = useState<AddMode>("single");

  const handleSingleSubmit = async () => {
    const response = await secureFetch("/single-word", {
      method: "POST",
      body: JSON.stringify({
        word: wordInput,
        translation: translationInput,
        language,
      }),
    });
    const data = await response.json();
    resetForm();
  };

  const handleBulkSubmit = async () => {
    const response = await secureFetch("/bulk-words", {
      method: "POST",
      body: JSON.stringify({
        words: bulkText,
        language,
      }),
    });
    const data = await response.json();

    resetForm();
  };

  const resetForm = () => {
    setWordInput("");
    setTranslationInput("");
    setBulkText("");
    setModalVisible(false);
    setAddMode("single");
  };

  // Styles dynamiques basés sur le thème
  const dynamicStyles = {
    modalOverlay: {
      backgroundColor: isDark ? "rgba(0, 0, 0, 0.7)" : "rgba(0, 0, 0, 0.5)",
    },
    modalContent: {
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
      borderColor: isDark ? "#2a2a2a" : "#e5e5e5",
    },
    modeSelector: {
      backgroundColor: isDark ? "#2a2a2a" : "#f5f5f5",
      borderColor: isDark ? "#3a3a3a" : "#e0e0e0",
    },
    modeButtonActive: {
      backgroundColor: isDark ? "#3a3a3a" : "#ffffff",
    },
    modeButtonText: {
      color: isDark ? "#999" : "#666",
    },
    modeButtonTextActive: {
      color: isDark ? "#fff" : "#000",
    },
    textArea: {
      backgroundColor: isDark ? "#2a2a2a" : "#f5f5f5",
      borderColor: isDark ? "#3a3a3a" : "#e0e0e0",
      color: isDark ? "#fff" : "#000",
    },
    placeholderColor: isDark ? "#666" : "#999",
  };

  return (
    <>
      <Button
        style={type == "add" ? styles.fab : undefined}
        size="icon"
        icon={type == "add" ? Plus : Pen}
        onPress={() => setModalVisible(true)}
      />
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={[styles.modalOverlay, dynamicStyles.modalOverlay]}
          onPress={() => setModalVisible(false)}
        >
          <Pressable
            style={[styles.modalContent, dynamicStyles.modalContent]}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text variant="title">
                {type == "add" ? "Add New Word" : "Edit Word"}
              </Text>

              {/* Mode selector */}
              {type == "add" && (
                <View
                  style={[
                    styles.modeSelector,
                    dynamicStyles.modeSelector,
                    { borderWidth: 1, borderRadius: 8 },
                  ]}
                >
                  <Pressable
                    style={[
                      styles.modeButton,
                      addMode === "single" && dynamicStyles.modeButtonActive,
                    ]}
                    onPress={() => setAddMode("single")}
                  >
                    <Text
                      style={[
                        dynamicStyles.modeButtonText,
                        addMode === "single" &&
                          dynamicStyles.modeButtonTextActive,
                      ]}
                    >
                      Single
                    </Text>
                  </Pressable>
                  <Pressable
                    style={[
                      styles.modeButton,
                      addMode === "bulk" && dynamicStyles.modeButtonActive,
                    ]}
                    onPress={() => setAddMode("bulk")}
                  >
                    <Text
                      style={[
                        dynamicStyles.modeButtonText,
                        addMode === "bulk" &&
                          dynamicStyles.modeButtonTextActive,
                      ]}
                    >
                      Multiple
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>

            <View style={styles.modalBody}>
              {addMode === "single" ? (
                <View style={{ gap: 16 }}>
                  <View>
                    <Text style={{ marginBottom: 8, fontWeight: "500" }}>
                      Word
                    </Text>
                    <Input
                      placeholder="Enter word"
                      value={wordInput}
                      onChangeText={setWordInput}
                    />
                  </View>
                  <View>
                    <Text style={{ marginBottom: 8, fontWeight: "500" }}>
                      Translation
                    </Text>
                    <Input
                      placeholder="Enter translation"
                      value={translationInput}
                      onChangeText={setTranslationInput}
                      keyboardType="default"
                      autoCapitalize="none"
                    />
                  </View>
                </View>
              ) : (
                <View>
                  <Text style={{ marginBottom: 8, fontWeight: "500" }}>
                    Multiple Add (one per line)
                  </Text>
                  <Text style={{ marginBottom: 8, fontSize: 12, opacity: 0.7 }}>
                    Format: word - translation
                  </Text>
                  <TextInput
                    style={[styles.textArea, dynamicStyles.textArea]}
                    placeholder={
                      language == "jp"
                        ? "例:\nhello - こんにちは\nworld - 世界\ncat - 猫"
                        : `Example:\nhello - bonjour\nworld - monde\ncat - chat`
                    }
                    placeholderTextColor={dynamicStyles.placeholderColor}
                    value={bulkText}
                    onChangeText={setBulkText}
                    multiline
                    numberOfLines={8}
                    textAlignVertical="top"
                  />
                </View>
              )}
            </View>

            <View style={styles.modalFooter}>
              <Button
                variant="outline"
                size="sm"
                onPress={() => {
                  setModalVisible(false);
                  setWordInput("");
                  setTranslationInput("");
                  setBulkText("");
                }}
              >
                <Text>Cancel</Text>
              </Button>
              <Button
                size="sm"
                onPress={
                  addMode === "single" ? handleSingleSubmit : handleBulkSubmit
                }
                disabled={
                  addMode === "single"
                    ? !wordInput.trim() || !translationInput.trim()
                    : !bulkText.trim()
                }
              >
                <Text>Add {addMode === "bulk" ? "All" : "Word"}</Text>
              </Button>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: 120,
    right: 20,
    zIndex: 1000,
    shadowRadius: 3.84,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    borderRadius: 12,
    padding: 20,
    width: "85%",
    maxWidth: 400,
    borderWidth: 1,
  },
  modalHeader: {
    marginBottom: 16,
  },
  modeSelector: {
    flexDirection: "row",
    marginTop: 12,
    borderRadius: 8,
    padding: 4,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: "center",
  },
  modalBody: {
    marginBottom: 20,
  },
  textArea: {
    borderRadius: 8,
    padding: 12,
    minHeight: 150,
    fontSize: 14,
    borderWidth: 1,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
});
