import { useState } from 'react';
import { Text, View, StyleSheet, Pressable, Modal, TextInput, ScrollView } from 'react-native';

interface Task {
  id: number;
  text: string;
  done: boolean;
}

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Проснуться в 5 утра', done: false },
    { id: 2, text: 'Умыться', done: false },
    { id: 3, text: 'Покушать', done: false },
    { id: 4, text: 'Собраться', done: false },
    { id: 5, text: 'Поехать в колледж', done: false },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');

  // Добавление новой задачи
  const addTask = () => {
    if (newTaskText.trim() === '') return;
    setTasks([...tasks, { id: Date.now(), text: newTaskText, done: false }]);
    setNewTaskText('');
    setModalVisible(false);
  };

  // Отметка о выполнении
  const toggleTask = (id: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  // Удаление задачи
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TaskApp 🌸</Text>
        <Text style={styles.subtitle}>Всего задач: {tasks.length}</Text>
      </View>

      <ScrollView style={styles.list}>
        {tasks.map((task) => (
          <View key={task.id} style={[styles.taskCard, task.done && styles.taskCardDone]}>
            <Pressable style={styles.taskTextContainer} onPress={() => toggleTask(task.id)}>
              <Text style={[styles.taskText, task.done && styles.taskDone]}>
                {task.done ? '♥ ' : '♡ '} {task.text}
              </Text>
            </Pressable>
            <Pressable onPress={() => deleteTask(task.id)}>
              <Text style={styles.deleteText}>✕</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>

      <Pressable style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Добавить задачу</Text>
      </Pressable>

      {/* Нежно-розовое всплывающее окно */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Новая задача ✨</Text>
            <TextInput
              style={styles.input}
              placeholder="Напишите вашу задачу..."
              placeholderTextColor="#C996AA"
              value={newTaskText}
              onChangeText={setNewTaskText}
            />
            <View style={styles.modalButtons}>
              <Pressable style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Отмена</Text>
              </Pressable>
              <Pressable style={styles.saveBtn} onPress={addTask}>
                <Text style={styles.saveBtnText}>Сохранить</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5',
    padding: 20,
    paddingTop: 65,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#883C5C',
  },
  subtitle: {
    fontSize: 16,
    color: '#B56E8B',
    marginTop: 4,
  },
  list: {
    flex: 1,
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FADADD',
  },
  taskCardDone: {
    backgroundColor: '#FCE4EC',
    borderColor: '#F8BBD0',
  },
  taskTextContainer: {
    flex: 1,
  },
  taskText: {
    color: '#5C2B40',
    fontSize: 16,
    fontWeight: '500',
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: '#B56E8B',
  },
  deleteText: {
    color: '#E57399',
    fontSize: 18,
    fontWeight: 'bold',
    paddingLeft: 12,
  },
  addButton: {
    backgroundColor: '#F48FB1',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(136, 60, 92, 0.35)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFF0F5',
    padding: 22,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#F8BBD0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#883C5C',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#FFFFFF',
    color: '#5C2B40',
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FADADD',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#FCE4EC',
  },
  cancelBtnText: {
    color: '#883C5C',
    fontWeight: 'bold',
  },
  saveBtn: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: '#F48FB1',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
