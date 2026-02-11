import { useEffect, useState } from "react";
import { View, StyleSheet, FlatList, Alert } from "react-native";
import { useLanguage } from "@/providers/language-provider";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Pen, Trash2, Plus } from "lucide-react-native";

import { Card, CardContent } from "@/components/ui/card";

import { useColor } from "@/hooks/useColor";
import { secureFetch } from "@/lib/api/secure-fetch";
import { ModalList } from "@/components/Lists/modal-list";

interface List {
  id: string;
  name: string;
  language: string;
  countWords: number;
}

export default function ListsScreen() {
  const { language } = useLanguage();
  const primary = useColor("primary");
  const [lists, setLists] = useState<List[]>([]);

  const getLists = async () => {
    const response = await secureFetch("/lists?language=" + language, {
      method: "GET",
    });
    console.log(response)
    const data = response.data;
    setLists(data);
  };

  useEffect(() => {
    getLists();
  }, [language]);

  const deleteWord = async (id: string) => {
    await secureFetch("/words/" + id, {
      method: "DELETE",
    });
    getLists();
  };

  const renderList = ({ item }: { item: List }) => (
    <Card style={styles.card}>
      <CardContent style={styles.cardContent}>
        <View>
          <Text style={styles.word} variant="body">
            {item.name}
          </Text>
          <Text style={styles.translation} variant="body">
            {item.language}
          </Text>
        </View>
        <View style={styles.cardButton}>
          <ModalList type="edit" list={item} />
          <Button
            size="icon"
            variant="destructive"
            icon={Trash2}
            onPress={() => deleteWord(item.id)}
          />
        </View>
      </CardContent>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={lists}
        renderItem={renderList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: primary }]}>
            No lists yet. Add your first list!
          </Text>
        }
      />
      <ModalList type="add" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardButton: {
    flexDirection: "row",
    gap: 12,
  },
  word: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  translation: {
    fontSize: 14,
  },
  list: {
    padding: 16,
    paddingBottom: 100, // Espace pour le bouton FAB
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});

