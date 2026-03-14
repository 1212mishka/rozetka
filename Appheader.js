// components/AppHeader.jsx
// Переиспользуемый хедер — устраняет дублирование во всех экранах

import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { sharedStyles } from './Shared';

const logoImage = require('../assets/logo.png');

/**
 * Хедер главного экрана (лого + корзина + поиск + bazar лого)
 */
export const MainHeader = ({ searchPlaceholder, onSearchChange, cartCount = 2, children }) => (
  <View style={sharedStyles.headerContainer}>
    <View style={sharedStyles.topRow}>
      <View style={sharedStyles.logoContainer}>
        <Image source={logoImage} style={sharedStyles.logoImage} resizeMode="contain" />
      </View>
      <TouchableOpacity style={sharedStyles.cartContainer}>
        <Ionicons name="cart-outline" size={30} color="white" />
        <View style={sharedStyles.badge}>
          <Text style={sharedStyles.badgeText}>{cartCount}</Text>
        </View>
      </TouchableOpacity>
    </View>

    <View style={sharedStyles.bazarWrapper}>
      <Image
        source={require('../assets/bazar.png')}
        style={sharedStyles.bazarLogo}
        resizeMode="contain"
      />
    </View>

    <View style={sharedStyles.searchSection}>
      <Ionicons name="search" size={20} color="#ccc" style={sharedStyles.searchIcon} />
      {children}
    </View>
  </View>
);

/**
 * Хедер внутренних экранов (кнопка назад + заголовок)
 */
export const StackHeader = ({ title, onBack, right }) => (
  <View style={[sharedStyles.headerContainer, { flexDirection: 'row', alignItems: 'center' }]}>
    <TouchableOpacity onPress={onBack} style={sharedStyles.backButton}>
      <Ionicons name="arrow-back" size={24} color="white" />
    </TouchableOpacity>
    <Text style={sharedStyles.headerTitle}>{title}</Text>
    {right || <View style={{ width: 28 }} />}
  </View>
);