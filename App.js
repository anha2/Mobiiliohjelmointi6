import { StyleSheet, Text, View, TextInput, Button, FlatList, Image } from "react-native";
import { useState } from "react";

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [ruoat, setRuoat] = useState([]);

  const handleFetch = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${keyword}`)
      .then((response) => {
        if (!response.ok) throw new Error("Error in fetch: " + response.statusText);
        return response.json();
      })
      .then((data) => {
        if (data.meals) {
          setRuoat(data.meals);
        } else {
          setRuoat([]);
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.syote} placeholder="Hakusana" value={keyword} onChangeText={(text) => setKeyword(text)} />

      <Button title="Find" onPress={handleFetch} />

      <FlatList
        data={ruoat}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <View style={styles.ainesosa}>
            <Text style={styles.ruoannimi}>{item.strMeal}</Text>
            <Image source={{ uri: item.strMealThumb }} style={styles.kuva} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 150,
  },
  syote: {
    fontSize: 18,
    width: 200,
    borderBottomWidth: 1,
    marginBottom: 10,
  },
  ainesosa: {
    alignItems: "center",
    marginVertical: 15,
  },
  ruoannimi: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  kuva: {
    width: 100,
    height: 50,
    borderRadius: 10,
  },
});
