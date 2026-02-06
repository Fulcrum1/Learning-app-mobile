import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import { useColor } from "@/hooks/useColor";
import { Feather } from "@expo/vector-icons";

interface Word {
  id: string;
  word: string;
  translation: string;
}

export default function WordsScreen() {
  const foreground = useColor("foreground");
  const background = useColor("background");
  const primary = useColor("primary");
  const muted = useColor("muted");

  const [words, setWords] = useState<Word[]>([
    { id: "1", word: "Hello", translation: "Bonjour" },
    { id: "2", word: "Goodbye", translation: "Au revoir" },
    { id: "3", word: "Thank you", translation: "Merci" },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingWord, setEditingWord] = useState<Word | null>(null);
  const [wordInput, setWordInput] = useState("");
  const [translationInput, setTranslationInput] = useState("");

  const openAddModal = () => {
    setEditingWord(null);
    setWordInput("");
    setTranslationInput("");
    setModalVisible(true);
  };

  const openEditModal = (word: Word) => {
    setEditingWord(word);
    setWordInput(word.word);
    setTranslationInput(word.translation);
    setModalVisible(true);
  };

  const saveWord = () => {
    if (!wordInput.trim() || !translationInput.trim()) {
      Alert.alert("Error", "Please fill in both fields");
      return;
    }

    if (editingWord) {
      // Update existing word
      setWords(
        words.map((w) =>
          w.id === editingWord.id
            ? { ...w, word: wordInput, translation: translationInput }
            : w,
        ),
      );
    } else {
      // Add new word
      const newWord: Word = {
        id: Date.now().toString(),
        word: wordInput,
        translation: translationInput,
      };
      setWords([...words, newWord]);
    }

    setModalVisible(false);
  };

  const deleteWord = (id: string) => {
    Alert.alert("Delete Word", "Are you sure you want to delete this word?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setWords(words.filter((w) => w.id !== id)),
      },
    ]);
  };

  const renderWord = ({ item }: { item: Word }) => (
    <View style={[styles.wordCard, { backgroundColor: muted }]}>
      <View style={styles.wordContent}>
        <Text style={[styles.word, { color: foreground }]}>{item.word}</Text>
        <Text style={[styles.translation, { color: primary }]}>
          {item.translation}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => openEditModal(item)}
          style={styles.actionButton}
        >
          <Feather name="edit-2" size={20} color={primary} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => deleteWord(item.id)}
          style={styles.actionButton}
        >
          <Feather name="trash-2" size={20} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: background }]}>
      <FlatList
        data={words}
        renderItem={renderWord}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: 100 }]}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: primary }]}>
            No words yet. Add your first word!
          </Text>
        }
      />

      <TouchableOpacity
        style={[styles.fab, { backgroundColor: primary }]}
        onPress={openAddModal}
      >
        <Feather name="plus" size={24} color={background} />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: foreground }]}>
                {editingWord ? "Edit Word" : "Add Word"}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Feather name="x" size={24} color={foreground} />
              </TouchableOpacity>
            </View>

            <TextInput
              style={[
                styles.input,
                { backgroundColor: muted, color: foreground },
              ]}
              placeholder="Word"
              placeholderTextColor={primary}
              value={wordInput}
              onChangeText={setWordInput}
            />

            <TextInput
              style={[
                styles.input,
                { backgroundColor: muted, color: foreground },
              ]}
              placeholder="Translation"
              placeholderTextColor={primary}
              value={translationInput}
              onChangeText={setTranslationInput}
            />

            <TouchableOpacity
              style={[styles.saveButton, { backgroundColor: primary }]}
              onPress={saveWord}
            >
              <Text style={[styles.saveButtonText, { color: background }]}>
                {editingWord ? "Update" : "Add"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  wordCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  wordContent: {
    flex: 1,
  },
  word: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  translation: {
    fontSize: 14,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    padding: 8,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 120,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  input: {
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  saveButton: {
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
