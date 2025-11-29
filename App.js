import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';

// ----- Данные (список статей) -----
const articles = [
  { id: 1, title: 'ИА: Новые технологии 2025' },
  { id: 2, title: 'Экономика: прогноз на год' },
  { id: 3, title: 'Спорт: итоги сезона' },
];

// ----- Экраны -----

function NewsListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.newsItem}
            onPress={() =>
              navigation.navigate('NewsDetail', {
                id: item.id,
                title: item.title,
              })
            }
          >
            <Text style={styles.newsTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

function NewsDetailScreen({ route }) {
  const { id, title } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.detailHeader}>{title}</Text>
      <Text>Идентификатор статьи: {id}</Text>
      <Text style={{ marginTop: 10 }}>
        Здесь будет полный текст новости...
      </Text>
    </View>
  );
}

function CategoriesScreen() {
  return (
    <View style={styles.simpleScreen}>
      <Text style={styles.simpleTitle}>Категории новостей</Text>
      <Text>Например: Технологии, Экономика, Спорт, Политика и т.д.</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={styles.simpleScreen}>
      <Text style={styles.simpleTitle}>Профиль пользователя</Text>
      <Text>Здесь можно отобразить имя, email и другие данные.</Text>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.simpleScreen}>
      <Text style={styles.simpleTitle}>Настройки</Text>
      <Text>Здесь могут быть настройки темы, языка и т.п.</Text>
    </View>
  );
}

// ----- Навигаторы -----

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Stack навигатор для новостей
function NewsStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="NewsList"
        component={NewsListScreen}
        options={{ title: 'Новости' }}
      />
      <Stack.Screen
        name="NewsDetail"
        component={NewsDetailScreen}
        options={{ title: 'Детали новости' }}
      />
    </Stack.Navigator>
  );
}

// Tab навигатор (Новости, Категории, Профиль)
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ size, color }) => {
          let iconName;

          if (route.name === 'Новости') iconName = 'newspaper-outline';
          if (route.name === 'Категории') iconName = 'list-outline';
          if (route.name === 'Профиль') iconName = 'person-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2f95dc',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Новости" component={NewsStackNavigator} />
      <Tab.Screen name="Категории" component={CategoriesScreen} />
      <Tab.Screen name="Профиль" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Drawer навигатор (Главное меню, Настройки)
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
      }}
    >
      <Drawer.Screen
        name="Главное меню"
        component={TabNavigator}
        options={{
          drawerIcon: ({ size, color }) => (
            <Ionicons name="menu" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Настройки"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ size, color }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// ----- Корневой компонент приложения -----

export default function App() {
  return (
    <NavigationContainer>
      <DrawerNavigator />
    </NavigationContainer>
  );
}

// ----- Стили -----

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  newsItem: {
    padding: 16,
    backgroundColor: '#f6f6f6',
    marginBottom: 12,
    borderRadius: 12,
  },
  newsTitle: {
    fontSize: 18,
  },
  detailHeader: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  simpleScreen: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-start',
  },
  simpleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
