import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import React, { useState } from "react";
import { useLanguage } from "@/providers/language-provider";
import { StyleSheet, Modal, Pressable, TextInput, useColorScheme } from "react-native";
import { secureFetch } from "@/lib/api/secure-fetch";

type AddMode = "single" | "bulk";

export function AddWord() {
  const { language } = useLanguage();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [bulkText, setBulkText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [addMode, setAddMode] = useState<AddMode>("single");

  const handleSingleSubmit = async () => {
    const response = await secureFetch("/words", {
      method: "POST",
      body: JSON.stringify({ word, translation, language }),
    });
    const data = await response.json();
    setWord("");
    setTranslation("");
    setModalVisible(false);
  };

  const handleBulkSubmit = async () => {
    // Format attendu: chaque ligne = "mot - traduction" ou "mot: traduction"
    const lines = bulkText.split("\n").filter((line) => line.trim());

    for (const line of lines) {
      const separators = [" - ", ": ", " : ", "- "];
      let word = "";
      let translation = "";

      for (const sep of separators) {
        if (line.includes(sep)) {
          const parts = line.split(sep);
          word = parts[0].trim();
          translation = parts.slice(1).join(sep).trim();
          break;
        }
      }

      if (word && translation) {
        await secureFetch("/words", {
          method: "POST",
          body: JSON.stringify({ word, translation, language }),
        });
      }
    }

    setBulkText("");
    setModalVisible(false);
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
        style={styles.fab}
        size="icon"
        icon={Plus}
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
              <Text variant="title">Add New Word</Text>

              {/* Mode selector */}
              <View style={[styles.modeSelector, dynamicStyles.modeSelector, { borderWidth: 1, borderRadius: 8 }]}>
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
                      addMode === "single" && dynamicStyles.modeButtonTextActive,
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
                      addMode === "bulk" && dynamicStyles.modeButtonTextActive,
                    ]}
                  >
                    Multiple
                  </Text>
                </Pressable>
              </View>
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
                      value={word}
                      onChangeText={setWord}
                    />
                  </View>
                  <View>
                    <Text style={{ marginBottom: 8, fontWeight: "500" }}>
                      Translation
                    </Text>
                    <Input
                      placeholder="Enter translation"
                      value={translation}
                      onChangeText={setTranslation}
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
                  setWord("");
                  setTranslation("");
                  setBulkText("");
                }}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onPress={
                  addMode === "single" ? handleSingleSubmit : handleBulkSubmit
                }
                disabled={
                  addMode === "single"
                    ? !word.trim() || !translation.trim()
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