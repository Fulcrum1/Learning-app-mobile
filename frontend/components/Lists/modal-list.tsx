import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pen, Plus, X } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import React, { useEffect, useState } from "react";
import { useLanguage } from "@/providers/language-provider";
import {
  StyleSheet,
  Modal,
  Pressable,
  TextInput,
  useColorScheme,
  FlatList,
  ScrollView,
} from "react-native";
import { secureFetch } from "@/lib/api/secure-fetch";
import { List, Word } from "@/lib/types";
import { getWords, getWordsCount } from "@/lib/words";

type AddMode = "manual" | "random";

function WordCard({ item, isDark }: { item: Word; isDark: boolean }) {
  return (
    <View
      style={[
        styles.wordCard,
        {
          backgroundColor: isDark ? "#0a0a0a" : "#fafafa",
          borderColor: isDark ? "#1a1a1a" : "#f0f0f0",
        },
      ]}
    >
      <Text style={[styles.wordText, { color: isDark ? "#fff" : "#000" }]}>
        {item.word}
      </Text>
      <Text
        style={[styles.translationText, { color: isDark ? "#888" : "#666" }]}
      >
        {item.translation}
      </Text>
    </View>
  );
}

export function ModalList({
  type,
  list,
}: {
  type: "add" | "edit";
  list?: List;
}) {
  const { language } = useLanguage();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [nameInput, setNameInput] = useState(list?.name || "");
  const [modalVisible, setModalVisible] = useState(false);
  const [addMode, setAddMode] = useState<AddMode>("manual");
  const [words, setWords] = useState<Word[]>([]);
  const [countWords, setCountWords] = useState<number>(0);
  const [randomInput, setRandomInput] = useState<string>("");

  useEffect(() => {
    getWords(language).then((words) => setWords(words));
    getWordsCount(language).then((count) => setCountWords(count));
  }, [language]);

  const handleManualSubmit = async () => {
    const response = await secureFetch("/manual-list", {
      method: "POST",
      body: JSON.stringify({
        name: nameInput,
        language,
      }),
    });
    const data = await response.json();
    resetForm();
  };

  const handleRandomSubmit = async () => {
    const response = await secureFetch("/random-list", {
      method: "POST",
      body: JSON.stringify({
        name: nameInput,
        count: parseInt(randomInput) || 0,
        language,
      }),
    });
    const data = await response.json();
    resetForm();
  };

  const resetForm = () => {
    setNameInput("");
    setRandomInput("");
    setModalVisible(false);
    setAddMode("manual");
  };

  // Styles dynamiques
  const dynamicStyles = {
    modalOverlay: {
      backgroundColor: isDark ? "rgba(0, 0, 0, 0.85)" : "rgba(0, 0, 0, 0.6)",
    },
    modalContent: {
      backgroundColor: isDark ? "#0f0f0f" : "#ffffff",
      borderColor: isDark ? "#1a1a1a" : "#f0f0f0",
    },
    modeSelector: {
      backgroundColor: isDark ? "#0a0a0a" : "#f8f8f8",
      borderColor: isDark ? "#1a1a1a" : "#e8e8e8",
    },
    modeButtonActive: {
      backgroundColor: isDark ? "#1a1a1a" : "#ffffff",
      shadowColor: isDark ? "#fff" : "#000",
    },
    modeButtonText: {
      color: isDark ? "#666" : "#999",
    },
    modeButtonTextActive: {
      color: isDark ? "#fff" : "#000",
    },
    textArea: {
      backgroundColor: isDark ? "#0a0a0a" : "#fafafa",
      borderColor: isDark ? "#1a1a1a" : "#e8e8e8",
      color: isDark ? "#fff" : "#000",
    },
    placeholderColor: isDark ? "#444" : "#aaa",
    label: {
      color: isDark ? "#ccc" : "#333",
    },
    infoText: {
      color: isDark ? "#666" : "#888",
    },
    emptyText: {
      color: isDark ? "#555" : "#999",
    },
    closeButton: {
      backgroundColor: isDark ? "#1a1a1a" : "#f5f5f5",
    },
  };

  return (
    <>
      <Button
        style={[
          type === "add" ? styles.fab : {},
          {
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8,
          },
        ]}
        size="icon"
        icon={type === "add" ? Plus : Pen}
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
            {/* Header avec bouton close */}
            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text variant="title" style={{ fontSize: 20, fontWeight: "600" }}>
                  {type === "add" ? "Add New List" : "Edit List"}
                </Text>
                <Text style={[styles.subtitle, dynamicStyles.infoText]}>
                  {type === "add"
                    ? "Create a custom vocabulary list"
                    : "Modify your list"}
                </Text>
              </View>
              <Pressable
                style={[styles.closeButton, dynamicStyles.closeButton]}
                onPress={() => setModalVisible(false)}
              >
                <X size={20} color={isDark ? "#888" : "#666"} />
              </Pressable>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Name Input */}
              <View style={styles.inputSection}>
                <Text style={[styles.label, dynamicStyles.label]}>
                  List Name
                </Text>
                <Input
                  placeholder="Enter list name"
                  value={nameInput}
                  onChangeText={setNameInput}
                  className="bg-[#0a0a0a] border-[#1a1a1a]"
                />
              </View>

              {/* Mode selector */}
              {type === "add" && (
                <View style={styles.inputSection}>
                  <Text style={[styles.label, dynamicStyles.label]}>
                    Creation Mode
                  </Text>
                  <View
                    style={[
                      styles.modeSelector,
                      dynamicStyles.modeSelector,
                      { borderWidth: 1 },
                    ]}
                  >
                    <Pressable
                      style={[
                        styles.modeButton,
                        addMode === "manual" && [
                          dynamicStyles.modeButtonActive,
                          styles.modeButtonActiveShadow,
                        ],
                      ]}
                      onPress={() => setAddMode("manual")}
                    >
                      <Text
                        style={[
                          styles.modeButtonTextStyle,
                          dynamicStyles.modeButtonText,
                          addMode === "manual" &&
                            dynamicStyles.modeButtonTextActive,
                        ]}
                      >
                        Manual
                      </Text>
                    </Pressable>
                    <Pressable
                      style={[
                        styles.modeButton,
                        addMode === "random" && [
                          dynamicStyles.modeButtonActive,
                          styles.modeButtonActiveShadow,
                        ],
                      ]}
                      onPress={() => setAddMode("random")}
                    >
                      <Text
                        style={[
                          styles.modeButtonTextStyle,
                          dynamicStyles.modeButtonText,
                          addMode === "random" &&
                            dynamicStyles.modeButtonTextActive,
                        ]}
                      >
                        Random
                      </Text>
                    </Pressable>
                  </View>
                </View>
              )}

              {/* Content Area */}
              <View style={styles.contentArea}>
                {addMode === "manual" ? (
                  <View>
                    <Text style={[styles.label, dynamicStyles.label]}>
                      Words Preview
                    </Text>
                    <View
                      style={[
                        styles.wordsContainer,
                        {
                          backgroundColor: isDark ? "#0a0a0a" : "#fafafa",
                          borderColor: isDark ? "#1a1a1a" : "#e8e8e8",
                        },
                      ]}
                    >
                      <FlatList
                        data={words.slice(0, 5)}
                        renderItem={({ item }) => <WordCard item={item} isDark={isDark} />}
                        keyExtractor={(item) => item.id}
                        scrollEnabled={false}
                        ListEmptyComponent={
                          <View style={styles.emptyState}>
                            <Text style={[styles.emptyText, dynamicStyles.emptyText]}>
                              No words yet
                            </Text>
                            <Text
                              style={[
                                styles.emptySubtext,
                                dynamicStyles.infoText,
                              ]}
                            >
                              Add your first word to get started
                            </Text>
                          </View>
                        }
                      />
                      {words.length > 5 && (
                        <Text
                          style={[styles.moreText, dynamicStyles.infoText]}
                        >
                          +{words.length - 5} more words
                        </Text>
                      )}
                    </View>
                  </View>
                ) : (
                  <View>
                    <Text style={[styles.label, dynamicStyles.label]}>
                      Number of Words
                    </Text>
                    <Text
                      style={[styles.availableCount, dynamicStyles.infoText]}
                    >
                      {countWords || 0} words available
                    </Text>
                    <TextInput
                      style={[styles.textArea, dynamicStyles.textArea]}
                      keyboardType="numeric"
                      placeholder={`Enter a number (max: ${countWords || 0})`}
                      placeholderTextColor={dynamicStyles.placeholderColor}
                      onChangeText={(text) => {
                        const numericValue = text.replace(/[^0-9]/g, "");
                        setRandomInput(numericValue);
                      }}
                      value={randomInput}
                      maxLength={countWords ? countWords.toString().length : 5}
                    />
                  </View>
                )}
              </View>
            </ScrollView>

            {/* Footer */}
            <View
              style={[
                styles.modalFooter,
                {
                  borderTopColor: isDark ? "#1a1a1a" : "#f0f0f0",
                },
              ]}
            >
              <Button
                variant="outline"
                size="sm"
                onPress={resetForm}
                style={{ paddingHorizontal: 20 }}
              >
                <Text>Cancel</Text>
              </Button>
              <Button
                size="sm"
                onPress={
                  addMode === "manual" ? handleManualSubmit : handleRandomSubmit
                }
                disabled={
                  !nameInput.trim() ||
                  (addMode === "random" &&
                    (!randomInput || parseInt(randomInput) <= 0))
                }
                style={{ paddingHorizontal: 20 }}
              >
                <Text>
                  {addMode === "manual"
                    ? "Create List"
                    : `Add ${randomInput || 0} Words`}
                </Text>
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
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    borderRadius: 16,
    width: "90%",
    maxWidth: 440,
    maxHeight: "85%",
    borderWidth: 1,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  modalBody: {
    paddingHorizontal: 24,
    maxHeight: 400,
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    letterSpacing: 0.2,
    textTransform: "uppercase",
  },
  modeSelector: {
    flexDirection: "row",
    borderRadius: 10,
    padding: 3,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  modeButtonActiveShadow: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  modeButtonTextStyle: {
    fontSize: 14,
    fontWeight: "500",
  },
  contentArea: {
    marginBottom: 20,
  },
  wordsContainer: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    minHeight: 120,
  },
  wordCard: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  wordText: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },
  translationText: {
    fontSize: 13,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 13,
  },
  moreText: {
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
    fontStyle: "italic",
  },
  availableCount: {
    fontSize: 12,
    marginBottom: 8,
  },
  textArea: {
    borderRadius: 10,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    minHeight: 56,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderTopWidth: 1,
  },
});
