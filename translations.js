export const translations = {
  en: {
    // Home Screen
    promotionalOffers: 'Special Offers',
    availablePhones: 'Available Phones',
    price: 'Price:',
    grn: '$',
    action: 'Sale!',
    description: 'Description:',
    placeOrder: 'Place Order',
    mainPage: 'Home',
    catalog: 'Catalog',
    lists: 'Lists',
    more: 'More',
    search: 'Search...',
    supportService: 'Support Service',
    
    // Product Screen
    toOrder: 'Place Order',
    
    // Orders Screen
    myOrdersTitle: 'My Orders',
    noOrders: 'No Orders',
    orderNumber: '№',
    orderSum: 'Order Total',
    
    // Profile Screen
    personalAccount: 'Personal Account',
    userProfile: 'User',
    myBonusAccount: 'My Bonus Account',
    premiumSubscription: 'Premium Subscription',
    myOrders: 'My Orders',
    myFavorites: 'My Favorites',
    serviceReturns: 'Service & Returns',
    notifications: 'My Notifications',
    comparison: 'Comparison',
    addressHours: 'Address & Hours',
    information: 'Information',
    complaints: 'Complaints & Suggestions',
    logout: 'Logout',
    
    // Catalog Screen
    catalogTitle: 'Catalog',
    searchHint: 'Search',
    freeDelivery: 'Free Delivery',
    
    // Registration Screen
    registrationTitle: 'Registration',
    firstName: 'First Name',
    lastName: 'Last Name',
    phone: 'Phone Number',
    email: 'Email',
    password: 'Create Password',
    passwordHint: 'Password must contain at least 6 characters with digits and Latin letters, including uppercase, and cannot match your name or email',
    fillAllFields: 'Fill all fields',
    signUp: 'Sign Up',
    signInAsUser: 'Sign in as user',
    loginFacebook: 'Facebook',
    loginGoogle: 'Google',
    termsText: 'By clicking the button, you agree to the',
    termsLink: 'Terms of Use',
    andText: 'and',
    privacyLink: 'Privacy Policy',
    loginError: 'Login Error',
    registrationError: 'Registration Error',
    backButton: 'Back',
    guest: 'Guest',
    
    // Phone descriptions
    iphone12_desc: 'Classic iPhone 12 with an excellent camera',
    iphone12pro_desc: 'Professional iPhone 12 Pro with triple camera',
    iphone12promax_desc: 'Maximum iPhone 12 Pro Max with large screen',
    galaxyS24_desc: 'Flagship Samsung Galaxy S24 with advanced camera',
    galaxyA54_desc: 'Budget Samsung Galaxy A54 with good screen',
    galaxyZFold5_desc: 'Foldable Samsung Galaxy Z Fold5 with revolutionary design',
    xiaomi14ultra_desc: 'Flagship Xiaomi 14 Ultra with powerful Leica camera',
    xiaomiRedmi13_desc: 'Reliable Xiaomi Redmi Note 13 with large battery',
    xiaomi14_desc: 'Powerful Xiaomi 14 with Snapdragon processor',
  },
  uk: {
    // Home Screen
    promotionalOffers: 'Акційні пропозиції',
    availablePhones: 'Доступні телефони',
    price: 'Ціна:',
    grn: 'грн.',
    action: 'Акція!',
    description: 'Опис:',
    placeOrder: 'Оформити замовлення',
    mainPage: 'Головна',
    catalog: 'Каталог',
    lists: 'Списки',
    more: 'Ще',
    search: 'Я шукаю...',
    supportService: 'Служба підтримки',
    
    // Product Screen
    toOrder: 'Оформити замовлення',
    
    // Orders Screen
    myOrdersTitle: 'Мої замовлення',
    noOrders: 'Немає замовлень',
    orderNumber: '№',
    orderSum: 'Сума замовлення',
    
    // Profile Screen
    personalAccount: 'Особистий кабінет',
    userProfile: 'Користувач',
    myBonusAccount: 'Мій бонусний рахунок',
    premiumSubscription: 'Підписка Premium',
    myOrders: 'Мої замовлення',
    myFavorites: 'Мої улюблені',
    serviceReturns: 'Сервіс та повернення товару',
    notifications: 'Мої сповіщення',
    comparison: 'Порівняння',
    addressHours: 'Адреса та час роботи',
    information: 'Інформація',
    complaints: 'Скарги та пропозиції',
    logout: 'Вихід',
    
    // Catalog Screen
    catalogTitle: 'Каталог',
    searchHint: 'Я шукаю',
    freeDelivery: 'Безкоштовна доставка',
    
    // Registration Screen
    registrationTitle: 'Реєстрація',
    firstName: 'Ім\'я',
    lastName: 'Прізвище',
    phone: 'Номер телефону',
    email: 'Ел. пошта',
    password: 'Придумайте пароль',
    passwordHint: 'Пароль повинен складатися з не менше ніж 6 символів, містити цифри та латинські літери, у тому числі великі, і не повинен збігатися з іменем та ел. поштою',
    fillAllFields: 'Заповніть всі поля',
    signUp: 'Зареєструватись',
    signInAsUser: 'Увійти як користувач',
    loginFacebook: 'Facebook',
    loginGoogle: 'Google',
    termsText: 'Натискаючи на кнопку, ви згодні з',
    termsLink: 'умовами використання',
    andText: 'та',
    privacyLink: 'політикою конфіденційності',
    loginError: 'Помилка входу',
    registrationError: 'Помилка реєстрації',
    backButton: 'Назад',
    guest: 'Гість',
    
    // Phone descriptions
    iphone12_desc: 'Класичний iPhone 12 з відмінною камерою',
    iphone12pro_desc: 'Професійний iPhone 12 Pro з потрійною камерою',
    iphone12promax_desc: 'Максимальний iPhone 12 Pro Max з великим екраном',
    galaxyS24_desc: 'Флагманський Samsung Galaxy S24 з передовою камерою',
    galaxyA54_desc: 'Бюджетний Samsung Galaxy A54 з гарним екраном',
    galaxyZFold5_desc: 'Складний Samsung Galaxy Z Fold5 з революційним дизайном',
    xiaomi14ultra_desc: 'Флагман Xiaomi 14 Ultra з потужною камерою Leica',
    xiaomiRedmi13_desc: 'Надійний Xiaomi Redmi Note 13 з великою батареєю',
    xiaomi14_desc: 'Потужний Xiaomi 14 з процесором Snapdragon',
  }
};

// Helper function to get translation
export const t = (key, lang = 'uk') => {
  return translations[lang]?.[key] || translations['uk']?.[key] || key;
};
