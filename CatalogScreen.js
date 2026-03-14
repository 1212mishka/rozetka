import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { getAllCategories, addCategory } from './db/categoryService';
import { t } from './translations';

export default function CatalogScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const initData = async () => {
      let allCategories = await getAllCategories();
      if (allCategories.length < 10) {
        const newCategories = [
          { name: 'Ноутбуки та комп\'ютери', description: 'Ноутбуки, стационарные компьютеры и аксессуары' },
          { name: 'Смартфони, ТВ і електроніка', description: 'Смартфоны, телевизоры и электронные устройства' },
          { name: 'Товари для геймерів', description: 'Игровые консоли, аксессуары и оборудование' },
          { name: 'Побутова техніка', description: 'Бытовая техника для дома' },
          { name: 'Товари для дому', description: 'Мебель, декор и товары для дома' },
          { name: 'Інструменти та автотовари', description: 'Инструменты и товары для автомобиля' },
          { name: 'Сантехніка та ремонт', description: 'Сантехника и материалы для ремонта' },
          { name: 'Дача, сад і город', description: 'Товары для дачи, сада и огорода' },
          { name: 'Спорт і захоплення', description: 'Спортивные товары и хобби' },
          { name: 'Одяг, взуття та прикраси', description: 'Одежда, обувь и украшения' }
        ];
        for (const cat of newCategories) {
          const exists = allCategories.find(c => c.name === cat.name);
          if (!exists) {
            await addCategory(cat);
          }
        }
        allCategories = await getAllCategories();
      }
      setCategories(allCategories);
    };
    initData();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('catalogTitle', language)}</Text>
          <View style={styles.headerActions}>
          {/* language buttons removed */}
          <TouchableOpacity style={styles.cartButton}>
            <Ionicons name="cart-outline" size={24} color="white" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('searchHint', language)}
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Контент */}
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.grid}>
          {categories.map(category => (
            <TouchableOpacity key={category.id} style={styles.categoryCard}>
              <View style={styles.iconContainer}>
                <Ionicons name="cube-outline" size={32} color="#00133d" />
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.premiumBanner}>
          <Text style={styles.premiumText}>{t('freeDelivery', language)}</Text>
          <Ionicons name="chevron-forward" size={20} color="#000" />
        </TouchableOpacity>
      </ScrollView>

      {/* НИЖНЯЯ ПАНЕЛЬ (FOOTER) */}
      <View style={styles.footerContainer}>
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Home')}>
            <Ionicons name="home" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>{t('mainPage', language)}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="grid-outline" size={24} color="#0066FF" />
            <Text style={[styles.tabLabel, {color: '#0066FF'}]}>{t('catalog', language)}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="heart-outline" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>{t('lists', language)}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Profile')}>
            <MaterialCommunityIcons name="account-details-outline" size={26} color="#8E8E93" />
            <Text style={styles.tabLabel}>{t('more', language)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#00133d',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#00133d',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    flex: 1,
    textAlign: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  /* language selector styles removed */
  cartButton: {
    position: 'relative',
    padding: 5,
  },
  cartBadge: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: '#a3ff00',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#00133d',
    fontSize: 11,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  content: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  contentContainer: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryName: {
    fontSize: 13,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  premiumBanner: {
    backgroundColor: '#fff9c4',
    width: '100%',
    marginHorizontal: 0,
    marginVertical: 28,
    paddingVertical: 28,
    paddingHorizontal: 24,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#ffe082',
  },
  premiumText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    flex: 1,
    textAlign: 'left',
  },
  footerContainer: {
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    width: '100%',
    height: 65,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 5,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    fontSize: 12,
    marginTop: 4,
    color: '#8E8E93',
  },
});