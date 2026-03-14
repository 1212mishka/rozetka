import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, SafeAreaView, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, ActivityIndicator, Image, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';

// logo image asset (replace this file with your actual photo)
const logoImage = require('./assets/logo.png');
import { createStackNavigator } from '@react-navigation/stack';
import CatalogScreen from './CatalogScreen';
import { addCategory, getAllCategories } from './db/categoryService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { translations, t } from './translations';

const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  const [phones, setPhones] = useState([]);
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const initData = async () => {
      const existingPhones = await getAllPhones();
      if (existingPhones.length === 0) {
        await addPhone({ 
          model: 'Apple', 
          phoneModel: 'iPhone 12', 
          price: 40000, 
          promotion: false, 
          photo: '', 
          description: 'Класичний iPhone 12 з відмінною камерою' 
        });
        await addPhone({ 
          model: 'Apple', 
            phoneModel: 'iPhone 12 Pro', 
            price: 65000, 
            promotion: true, 
            photo: '', 
            description: 'Гармонійний iPhone 12 Pro: більше екран, преміум дизайн, покращена камера, ідеальний для special offer.' 
        });
        await addPhone({ 
          model: 'Apple', 
          phoneModel: 'iPhone 12 Pro Max', 
          price: 70000, 
          promotion: false, 
          photo: '', 
          description: 'Максимальний iPhone 12 Pro Max з великим екраном' 
        });
        await addPhone({ 
          model: 'Samsung', 
          phoneModel: 'Galaxy S24', 
          price: 65000, 
          promotion: true, 
          photo: '', 
          description: 'Флагманський Samsung Galaxy S24 з передовою камерою' 
        });
        await addPhone({ 
          model: 'Samsung', 
          phoneModel: 'Galaxy A54', 
          price: 35000, 
          promotion: false, 
          photo: '', 
          description: 'Бюджетний Samsung Galaxy A54 з гарним екраном' 
        });
        await addPhone({ 
          model: 'Samsung', 
          phoneModel: 'Galaxy Z Fold5', 
          price: 95000, 
          promotion: false, 
          photo: '', 
          description: 'Складний Samsung Galaxy Z Fold5 з революційним дизайном' 
        });
        await addPhone({ 
          model: 'Xiaomi', 
          phoneModel: '14 Ultra', 
          price: 55000, 
          promotion: true, 
          photo: '', 
          description: 'Флагман Xiaomi 14 Ultra з потужною камерою Leica' 
        });
        await addPhone({ 
          model: 'Xiaomi', 
          phoneModel: 'Redmi Note 13', 
          price: 25000, 
          promotion: false, 
          photo: '', 
          description: 'Надійний Xiaomi Redmi Note 13 з великою батареєю' 
        });
        await addPhone({ 
          model: 'Xiaomi', 
          phoneModel: '14', 
          price: 45000, 
          promotion: true, 
          photo: '', 
          description: 'Потужний Xiaomi 14 з процесором Snapdragon' 
        });
      }

      const existingCategories = await getAllCategories();
      if (existingCategories.length === 0) {
        await addCategory({ name: 'Ноутбуки та комп\'ютери', description: 'Ноутбуки, стаціонарні комп\'ютери та акесуари' });
        await addCategory({ name: 'Смартфони, ТВ і електроніка', description: 'Смартфони, телевізори та електронні пристрої' });
        await addCategory({ name: 'Товари для геймерів', description: 'Ігрові консолі, акесуари та обладнання' });
        await addCategory({ name: 'Побутова техніка', description: 'Побутова техніка для дому' });
        await addCategory({ name: 'Товари для дому', description: 'Меблі, декор та товари для дому' });
        await addCategory({ name: 'Інструменти та автотовари', description: 'Інструменти та товари для автомобіля' });
        await addCategory({ name: 'Сантехніка та ремонт', description: 'Сантехніка та матеріали для ремонту' });
        await addCategory({ name: 'Дача, сад і город', description: 'Товари для дачі, саду та городу' });
        await addCategory({ name: 'Спорт і захоплення', description: 'Спортивні товари та хобі' });
        await addCategory({ name: 'Одяг, взуття та прикраси', description: 'Одяг, взуття та прикраси' });
        await addCategory({ name: 'Краса та здровя', description: '' });
        await addCategory({ name: 'Дитячі товари', description: '' });
        await addCategory({ name: 'Зоотовари', description: '' });
        await addCategory({ name: 'Канцтовари та книги', description: '' });
        await addCategory({ name: 'Алкогольні напої та продукти', description: '' });
        await addCategory({ name: 'Товари для бізнесу та послуги', description: '' });

        

      }

      const allPhones = await getAllPhones();
      setPhones(allPhones);
    };
    initData();
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      
      <View style={styles.headerContainer}>
        <View style={styles.topRow}>
          <View style={styles.logoContainer}>
            <Image 
              source={logoImage}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* language selector removed */}

          <TouchableOpacity style={styles.cartContainer}>
            <Ionicons name="cart-outline" size={30} color="white" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* логотип Baza-R над поиском */}
        <View style={styles.bazarWrapper}>
          <Image
            source={require('./assets/bazar.png')}
            style={styles.bazarLogo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.searchSection}>
          <Ionicons name="search" size={20} color="#ccc" style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder={t('search', language)}
            placeholderTextColor="#999"
          />
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.promotionalBanner}>
          <Image
            source={require('./assets/promo.png')}
            style={styles.promotionalBannerImage}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.sectionTitle}>{t('promotionalOffers', language)}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promoSection} contentContainerStyle={{paddingHorizontal: 10}}>
          {phones.filter(p => p.promotion).map(p => {
            const label = `${p.model} ${p.phoneModel}`;
            const lname = label.toLowerCase();
            let icon = null;
            if (lname.includes('iphone') || lname.includes('apple')) {
              icon = <MaterialCommunityIcons name="apple" size={40} color="#00133d" />;
            } else if (lname.includes('samsung') || lname.includes('galaxy') || lname.includes('android')) {
              icon = <MaterialCommunityIcons name="android" size={40} color="#3ddc84" />;
            } else {
              icon = <Ionicons name="phone-portrait-outline" size={36} color="#8E8E93" />;
            }

            return (
              <View key={p.id} style={[styles.promoCard, p.phoneModel === 'iPhone 12 Pro' ? { width: 140, height: 260, padding: 20, borderRadius: 18, justifyContent: 'flex-start' } : {}]}>
                {/* Фото сверху */}
                <View style={{ width: p.phoneModel === 'iPhone 12 Pro' ? 60 : 90, height: p.phoneModel === 'iPhone 12 Pro' ? 60 : 90, alignSelf: 'center', marginBottom: 8 }}>
                  <Image
                    source={p.photo ? { uri: p.photo } : require('./assets/default-product.png')}
                    style={{ width: p.phoneModel === 'iPhone 12 Pro' ? 60 : 90, height: p.phoneModel === 'iPhone 12 Pro' ? 60 : 90, resizeMode: 'contain' }}
                  />
                </View>
                {/* Название товара */}
                <Text style={styles.promoTitle} numberOfLines={2}>{label}</Text>
                {/* Цены внизу блока */}
                <View style={{ position: 'absolute', bottom: 20, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', minHeight: 40 }}>
                  {p.oldPrice ? (
                    <Text style={{ color: '#999', textDecorationLine: 'line-through', fontSize: 16, marginRight: 8 }}>
                      {p.oldPrice} {t('grn', language)}
                    </Text>
                  ) : null}
                  <Text style={{ color: '#ff2d55', fontWeight: '700', fontSize: 22 }}>
                    {p.price} {t('grn', language)}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        <Text style={styles.title}>{t('availablePhones', language)}</Text>
        {phones.map(phone => {
          const label = `${phone.model} ${phone.phoneModel}`;
          const lname = label.toLowerCase();
          let icon = null;
          let descKey = '';
          
          // Determine icon and description key
          if (lname.includes('iphone 12 pro max')) {
            icon = <MaterialCommunityIcons name="apple" size={64} color="#00133d" />;
            descKey = 'iphone12promax_desc';
          } else if (lname.includes('iphone 12 pro')) {
            icon = <MaterialCommunityIcons name="apple" size={64} color="#00133d" />;
            descKey = 'iphone12pro_desc';
          } else if (lname.includes('iphone 12')) {
            icon = <MaterialCommunityIcons name="apple" size={64} color="#00133d" />;
            descKey = 'iphone12_desc';
          } else if (lname.includes('galaxy z fold')) {
            icon = <MaterialCommunityIcons name="android" size={64} color="#3ddc84" />;
            descKey = 'galaxyZFold5_desc';
          } else if (lname.includes('galaxy s24')) {
            icon = <MaterialCommunityIcons name="android" size={64} color="#3ddc84" />;
            descKey = 'galaxyS24_desc';
          } else if (lname.includes('galaxy a54')) {
            icon = <MaterialCommunityIcons name="android" size={64} color="#3ddc84" />;
            descKey = 'galaxyA54_desc';
          } else if (lname.includes('14 ultra')) {
            icon = <Ionicons name="phone-portrait-outline" size={56} color="#8E8E93" />;
            descKey = 'xiaomi14ultra_desc';
          } else if (lname.includes('redmi note 13')) {
            icon = <Ionicons name="phone-portrait-outline" size={56} color="#8E8E93" />;
            descKey = 'xiaomiRedmi13_desc';
          } else if (lname.includes('xiaomi 14')) {
            icon = <Ionicons name="phone-portrait-outline" size={56} color="#8E8E93" />;
            descKey = 'xiaomi14_desc';
          } else {
            icon = <Ionicons name="phone-portrait-outline" size={56} color="#8E8E93" />;
          }

          return (
            <TouchableOpacity key={phone.id} onPress={() => navigation.navigate('Product',{phone})}>
              <View style={styles.phoneItem}>
                <View style={styles.phoneRow}>
                  <View style={styles.phoneImage}>{icon}</View>
                  <View style={styles.phoneMeta}>
                    <Text style={styles.phoneTitle}>{label}</Text>
                    <Text style={styles.phonePrice}>{t('price', language)} {phone.price} {t('grn', language)}</Text>
                    {phone.promotion && <Text style={styles.promotion}>{t('action', language)}</Text>}
                  </View>
                </View>
                <Text style={styles.phoneDesc}>{t(descKey, language) || phone.description}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footerContainer}>
        {/* <TouchableOpacity style={styles.supportButton}>
          <Text style={styles.supportButtonText}>Служба підтримки</Text>
        </TouchableOpacity> */}

        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="home" size={24} color="#0066FF" />
            <Text style={[styles.tabLabel, {color: '#0066FF'}]}>Головна</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Catalog')}>
            <Ionicons name="grid-outline" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>Каталог</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="heart-outline" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>Списки</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Profile')}>
            <MaterialCommunityIcons name="account-details-outline" size={26} color="#8E8E93" />
            <Text style={styles.tabLabel}>Ще</Text>
          </TouchableOpacity>
        </View>
      </View>
      
    </SafeAreaView>
  );
}


function ProductScreen({ route, navigation }) {
  const { phone } = route.params;
  const [language, setLanguage] = useState('en');
  
  // Get the correct description key
  const getDescKey = () => {
    const lname = (phone.model + ' ' + phone.phoneModel).toLowerCase();
    if (lname.includes('iphone 12 pro max')) return 'iphone12promax_desc';
    if (lname.includes('iphone 12 pro')) return 'iphone12pro_desc';
    if (lname.includes('iphone 12')) return 'iphone12_desc';
    if (lname.includes('galaxy z fold')) return 'galaxyZFold5_desc';
    if (lname.includes('galaxy s24')) return 'galaxyS24_desc';
    if (lname.includes('galaxy a54')) return 'galaxyA54_desc';
    if (lname.includes('14 ultra')) return 'xiaomi14ultra_desc';
    if (lname.includes('redmi note 13')) return 'xiaomiRedmi13_desc';
    if (lname.includes('xiaomi 14')) return 'xiaomi14_desc';
    return '';
  };
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{phone.model} {phone.phoneModel}</Text>
        <View style={styles.languageSelector}>
          <TouchableOpacity 
            style={[styles.langButton, language === 'en' && styles.langButtonActive]}
            onPress={() => setLanguage('en')}
          >
            <Text style={[styles.langText, language === 'en' && styles.langTextActive]}>EN</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.langButton, language === 'uk' && styles.langButtonActive]}
            onPress={() => setLanguage('uk')}
          >
            <Text style={[styles.langText, language === 'uk' && styles.langTextActive]}>UK</Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={styles.content} contentContainerStyle={styles.productContainer}>
        <View style={styles.productImageWrapper}>
          {(() => {
            const lname = (phone.model + ' ' + phone.phoneModel).toLowerCase();
            if (lname.includes('iphone') || lname.includes('apple')) {
              return <MaterialCommunityIcons name="apple" size={128} color="#00133d" />;
            } else if (lname.includes('samsung') || lname.includes('galaxy') || lname.includes('android')) {
              return <MaterialCommunityIcons name="android" size={128} color="#3ddc84" />;
            } else {
              return <Ionicons name="phone-portrait-outline" size={112} color="#8E8E93" />;
            }
          })()}
        </View>
        <Text style={styles.productPrice}>{phone.price} {t('grn', language)}</Text>
        {phone.promotion && <Text style={styles.promotion}>{t('action', language)}</Text>}
        <Text style={styles.productDesc}>{t(getDescKey(), language) || phone.description}</Text>
        <TouchableOpacity style={styles.orderButton} onPress={() => navigation.navigate('Orders')}>
          <Text style={styles.orderButtonText}>{t('toOrder', language)}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}


function OrdersScreen({ navigation }) {
  const [ordersList, setOrdersList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const userId = await AsyncStorage.getItem('userId');
        if (userId) {
          const ord = await getOrdersByUser(parseInt(userId));
          setOrdersList(ord);
        }
      } catch (e) {
        console.warn('load orders error', e);
      }
      setLoading(false);
    };
    load();
  }, []);

  const statusColor = (status) => {
    switch (status) {
      case 'processing': return '#ff9500';
      case 'delivered': return '#4cd964';
      case 'completed': return '#4cd964';
      case 'cancelled': return '#ff3b30';
      default: return '#8e8e93';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Мої замовлення</Text>
      </View>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#0066FF" />
        ) : ordersList.length === 0 ? (
          <Text style={{textAlign:'center', marginTop:20, color:'#333'}}>Немає замовлень</Text>
        ) : (
          ordersList.map(o => {
            const total = o.items.reduce((sum, i) => sum + (i.price || 0) * (i.qty||1), 0);
            const firstImg = o.items[0]?.image;
            const date = new Date(o.createdAt).toLocaleDateString();
            return (
              <View key={o.id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderNumber}>№ {o.id}</Text>
                  <Text style={styles.orderDate}>{date}</Text>
                </View>
                <Text style={[styles.orderStatus, {color: statusColor(o.status)}]}>{o.status}</Text>
                {firstImg ? <Image source={{uri:firstImg}} style={styles.orderImage} /> : null}
                <Text style={styles.orderTotal}>Сума замовлення {total}₴</Text>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileScreen({ navigation, onLogout }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userId = await AsyncStorage.getItem('userId');
        if (userId) {
          // Здесь можно загрузить пользователя из БД по ID
          // const dbUser = await getUserById(parseInt(userId));
          // setUser(dbUser);
          setUser({ id: userId, firstName: 'Користувач' });
        }
      } catch (e) {
        console.warn('load user error', e);
      }
    };
    loadUser();
  }, []);

  const menuItems = [
    { icon: 'account-circle', label: `Користувач ${user?.firstName || 'Гість'}` },
    { icon: 'star', label: 'Мої бонускічні рахунок' },
    { icon: 'crown', label: 'Підписка Premium' },
    { icon: 'clipboard-list', label: 'Мої замовлення', action: 'orders' },
    { icon: 'heart', label: 'Мій гарнець' },
    { icon: 'undo', label: 'Сервіс та повернення товара' },
    { icon: 'bell', label: 'Мої сповіщення' },
    { icon: 'eye', label: 'Порівняння' },
    { icon: 'map-marker', label: 'Адреса та час роботи' },
    { icon: 'information', label: 'Інформація' },
    { icon: 'alert-circle', label: 'Скарги та пропозиції' },
  ];

  const handleLogout = async () => {
    try {
      await AsyncStorage.setItem('isLoggedIn', 'false');
      onLogout();
    } catch (e) {
      console.warn('logout error', e);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.headerContainer}>
        <View style={styles.topRow}>
          <View style={styles.logoContainer}>
            <Image 
              source={logoImage}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <TouchableOpacity style={styles.cartContainer}>
            <Ionicons name="cart-outline" size={30} color="white" />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.profileTitle}>Особистий кабінет</Text>
        {menuItems.map((item, idx) => (
          <TouchableOpacity key={idx} style={styles.menuItem} onPress={() => {
            if (item.action === 'orders') {
              navigation.navigate('Orders');
            }
          }}>
            <MaterialCommunityIcons name={item.icon} size={24} color="#00133d" style={{marginRight: 12}} />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={20} color="#ddd" style={{marginLeft: 'auto'}} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={[styles.registerButton, {marginTop: 20, marginBottom: 20}]} onPress={handleLogout}>
          <Text style={styles.registerButtonText}>Вихід</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.footerContainer}>
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Home')}>
            <Ionicons name="home" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>Головна</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Catalog')}>
            <Ionicons name="grid-outline" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>Каталог</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem}>
            <Ionicons name="heart-outline" size={24} color="#8E8E93" />
            <Text style={styles.tabLabel}>Списки</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Profile')}>
            <MaterialCommunityIcons name="account-details-outline" size={26} color="#0066FF" />
            <Text style={[styles.tabLabel, {color: '#0066FF'}]}>Ще</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Catalog" component={CatalogScreen} />
        <Stack.Screen name="Product" component={ProductScreen} />
        <Stack.Screen name="Orders" component={OrdersScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#00133d', 
  },
  headerContainer: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoImage: {
    width: 120,
    height: 36,
  },
  bazarWrapper: {
    position: 'absolute',
    top: 6,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  bazarLogo: {
    width: 140,
    height: 40,
    // image is centered by wrapper
  },
  cartContainer: {
    position: 'absolute',
    right: 0,
  },
  /* language selector styles removed */
  badge: {
    position: 'absolute',
    right: -5,
    top: -5,
    backgroundColor: '#a3ff00',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#00133d',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 45,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
  },
  promotionalBanner: {
    width: Dimensions.get('window').width,
    alignSelf: 'center',
    height: 180,
    marginVertical: 0,
    borderRadius: 0,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  promotionalBannerImage: {
    width: '100%',
    height: '100%',
    marginLeft: 0,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#00133d',
  },
  phoneItem: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  phoneMeta: {
    flex: 1,
  },
  phoneTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00133d',
  },
  phonePrice: {
    fontSize: 16,
    color: '#a3ff00',
    marginVertical: 5,
  },
  promotion: {
    fontSize: 14,
    color: '#ff0000',
    fontWeight: 'bold',
  },
  phoneDesc: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  
  footerContainer: {
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  supportButton: {
    backgroundColor: '#0066FF',
    width: '90%',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  supportButtonText: {
    color: 'rgba(255, 255, 255, 1)',
    fontSize: 16,
    fontWeight: '600',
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
  regContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    width: '90%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  regTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#00133d',
    marginBottom: 20,
  },
  regInput: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 12,
    fontSize: 16,
  },
  registerButton: {
    backgroundColor: '#0066FF',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },
  registerButtonText: {
    color: 'rgba(255, 255, 255, 1)',
    fontWeight: '700',
    fontSize: 16,
  },
  passwordHint: {
    fontSize: 12,
    color: '#666',
    marginHorizontal: 5,
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
  orText: {
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    fontSize: 14,
    textAlign: 'center',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  socialText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  termsText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 20,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  linkText: {
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#00133d',
    marginTop: 10,
    marginBottom: 8,
  },
  promoSection: {
    height: 150,
  },
  promoCard: {
    width: 160,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  productContainer: {
    padding: 20,
    alignItems: 'center',
  },
  productImageWrapper: {
    marginVertical: 20,
  },
  productPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 10,
  },
  productDesc: {
    color: '#fff',
    marginTop: 10,
    textAlign: 'center',
  },
  orderButton: {
    marginTop: 30,
    backgroundColor: '#0066FF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  orderButtonText: {
    color: 'rgba(255, 255, 255, 1)',
    fontWeight: 'bold',
    fontSize: 16,
  },
  promoImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f6f6f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  promoTitle: {
    fontSize: 14,
    color: '#00133d',
    fontWeight: '600',
  },
  promoPrice: {
    color: '#ff2d55',
    fontWeight: '700',
    marginTop: 6,
  },
  profileTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#00133d',
    marginVertical: 15,
    marginHorizontal: 15,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuLabel: {
    fontSize: 16,
    color: '#00133d',
    flex: 1,
  },
  orderCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  orderText: {
    fontSize: 16,
    color: '#00133d',
    marginBottom: 4,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00133d',
  },
  orderDate: {
    fontSize: 14,
    color: '#8e8e93',
  },
  orderStatus: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  orderImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'right',
    color: '#00133d',
  },
});