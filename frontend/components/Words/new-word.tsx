import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import React, { useState } from "react";
import { useLanguage } from "@/providers/language-provider";
import { StyleSheet, Modal, Pressable, TextInput } from "react-native";

type AddMode = "single" | "bulk";

export function AddWord() {
  const { language } = useLanguage();
  const [word, setWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [bulkText, setBulkText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [addMode, setAddMode] = useState<AddMode>("single");

  const handleSingleSubmit = async () => {
    console.log("Submitting word:", { word, translation, language });
    const response = await fetch("http://192.168.21.6:8080/words", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ word, translation, language }),
    });
    const data = await response.json();
    console.log(data);
    setWord("");
    setTranslation("");
    setModalVisible(false);
  };

  const handleBulkSubmit = async () => {
    // Format attendu: chaque ligne = "mot - traduction" ou "mot: traduction"
    const lines = bulkText.split("\n").filter(line => line.trim());
    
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
        await fetch("http://192.168.21.6:8080/words", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ word, translation, language }),
        });
      }
    }
    
    setBulkText("");
    setModalVisible(false);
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
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <Pressable 
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalHeader}>
              <Text variant="title">Add New Word</Text>
              
              {/* Mode selector */}
              <View style={styles.modeSelector}>
                <Pressable
                  style={[
                    styles.modeButton,
                    addMode === "single" && styles.modeButtonActive
                  ]}
                  onPress={() => setAddMode("single")}
                >
                  <Text style={[
                    styles.modeButtonText,
                    addMode === "single" && styles.modeButtonTextActive
                  ]}>
                    Single
                  </Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.modeButton,
                    addMode === "bulk" && styles.modeButtonActive
                  ]}
                  onPress={() => setAddMode("bulk")}
                >
                  <Text style={[
                    styles.modeButtonText,
                    addMode === "bulk" && styles.modeButtonTextActive
                  ]}>
                    Multiple
                  </Text>
                </Pressable>
              </View>
            </View>
            
            <View style={styles.modalBody}>
              {addMode === "single" ? (
                <View style={{ gap: 16 }}>
                  <View>
                    <Text style={{ marginBottom: 8, fontWeight: "500" }}>Word</Text>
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
                    style={styles.textArea}
                    placeholder={language == "jp" ? "例:\nhello - こんにちは\nworld - 世界\ncat - 猫" : `Example:\nhello - bonjour\nworld - monde\ncat - chat`}
                    placeholderTextColor="#666"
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
                onPress={addMode === "single" ? handleSingleSubmit : handleBulkSubmit}
                disabled={
                  addMode === "single" 
                    ? (!word.trim() || !translation.trim())
                    : !bulkText.trim()
                }
              >
                Add {addMode === "bulk" ? "All" : "Word"}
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
    position: 'absolute',
    bottom: 120,
    right: 20,
    zIndex: 1000,
    shadowRadius: 3.84,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
    width: '85%',
    maxWidth: 400,
  },
  modalHeader: {
    marginBottom: 16,
  },
  modeSelector: {
    flexDirection: 'row',
    marginTop: 12,
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 4,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  modeButtonActive: {
    backgroundColor: '#3a3a3a',
  },
  modeButtonText: {
    fontSize: 14,
    color: '#999',
  },
  modeButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  modalBody: {
    marginBottom: 20,
  },
  textArea: {
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    minHeight: 150,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
});