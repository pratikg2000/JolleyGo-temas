import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";

const App = () => {
  const [task, setTask] = useState("");
  const [taskList, setTasklist] = useState([
    "hello",
    "world",
    "this",
    "is",
    "a",
    "todo",
    "app",
  ]);
  const addtask = () => {
    if (task.trim() !== "") {
      setTasklist([...taskList, task]);
      setTask("");
    }
  };
  return (
    <View>
      <Text>Todo</Text>
      <TextInput
        value=""
        onChangeText={(text) => setTask(text)}
        placeholder="Enter a task"
      />
      <TouchableOpacity onPress={addtask}>
        <Text>add</Text>
      </TouchableOpacity>
      <FlatList
        data={taskList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={(item) => (
          <View>
            <Text>{item}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({});
