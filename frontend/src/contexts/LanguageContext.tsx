import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.overview': 'Overview',
    'nav.products': 'Products',
    'nav.language': 'Language',
    'nav.logout': 'Logout',
    
    // Sign In
    'signin.title': 'Sign In',
    'signin.email': 'Email',
    'signin.password': 'Password',
    'signin.button': 'Sign In',
    'signin.error': 'Invalid email or password',
    
    // Overview
    'overview.title': 'Overview',
    'overview.totalSold': 'Total Products Sold',
    'overview.totalAvailable': 'Total Products Available',
    'overview.totalGains': 'Total Gains After Taxes',
    'overview.avgGain': 'Avg Gain Per Product',
    'overview.categoryStock': 'Products in Stock by Category',
    'overview.topProducts': 'Top 5 Sold Products',
    'overview.stockStatus.out': 'Out of Stock',
    'overview.stockStatus.low': 'Low Stock',
    'overview.stockStatus.in': 'In Stock',
    'overview.salesOverTime': 'Sales Over Time',
    'overview.filter.period': 'Period',
    'overview.filter.week': 'Week',
    'overview.filter.month': 'Month',
    'overview.filter.year': 'Year',
    
    // Products
    'products.title': 'Products',
    'products.search': 'Search products...',
    'products.name': 'Name',
    'products.category': 'Category',
    'products.price': 'Price',
    'products.stock': 'Stock',
    'products.sold': 'Sold',
    'products.actions': 'Actions',
    'products.edit': 'Edit',
    'products.delete': 'Delete',
    'products.createReminder': 'Create Reminder',
    'products.summary': 'Product Summary',
    'products.summary.name': 'Name',
    'products.summary.category': 'Category',
    'products.summary.inStock': 'In Stock Left',
    'products.summary.totalSold': 'Total Sold Quantity',
    'products.summary.totalSoldEur': 'Total Sold in EUR',
    'products.deleteConfirm': 'Are you sure you want to delete this product?',
    'products.deleteSuccess': 'Product deleted successfully',
    'products.editSuccess': 'Product updated successfully',
    'products.reminderSuccess': 'Reminder created successfully',
    
    // Common
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    
    // Not Found
    'notFound.title': 'Page Not Found',
    'notFound.message': 'The page you are looking for does not exist.',
    'notFound.backToHome': 'Back to Main Page',
  },
  de: {
    // Navigation
    'nav.overview': 'Übersicht',
    'nav.products': 'Produkte',
    'nav.language': 'Sprache',
    'nav.logout': 'Abmelden',
    
    // Sign In
    'signin.title': 'Anmelden',
    'signin.email': 'E-Mail',
    'signin.password': 'Passwort',
    'signin.button': 'Anmelden',
    'signin.error': 'Ungültige E-Mail oder Passwort',
    
    // Overview
    'overview.title': 'Übersicht',
    'overview.totalSold': 'Gesamt Verkaufte Produkte',
    'overview.totalAvailable': 'Gesamt Verfügbare Produkte',
    'overview.totalGains': 'Gesamtgewinn Nach Steuern',
    'overview.avgGain': 'Durchschnittlicher Gewinn Pro Produkt',
    'overview.categoryStock': 'Produkte Auf Lager Nach Kategorie',
    'overview.topProducts': 'Top 5 Verkaufte Produkte',
    'overview.stockStatus.out': 'Nicht Vorrätig',
    'overview.stockStatus.low': 'Niedriger Bestand',
    'overview.stockStatus.in': 'Auf Lager',
    'overview.salesOverTime': 'Verkäufe Über Die Zeit',
    'overview.filter.period': 'Zeitraum',
    'overview.filter.week': 'Woche',
    'overview.filter.month': 'Monat',
    'overview.filter.year': 'Jahr',
    
    // Products
    'products.title': 'Produkte',
    'products.search': 'Produkte suchen...',
    'products.name': 'Name',
    'products.category': 'Kategorie',
    'products.price': 'Preis',
    'products.stock': 'Lager',
    'products.sold': 'Verkauft',
    'products.actions': 'Aktionen',
    'products.edit': 'Bearbeiten',
    'products.delete': 'Löschen',
    'products.favorite': 'Favorit',
    'products.createReminder': 'Erinnerung Erstellen',
    'products.summary': 'Produktzusammenfassung',
    'products.summary.name': 'Name',
    'products.summary.category': 'Kategorie',
    'products.summary.inStock': 'Auf Lager Verbleibend',
    'products.summary.totalSold': 'Gesamt Verkaufte Menge',
    'products.summary.totalSoldEur': 'Gesamt Verkauft in EUR',
    'products.deleteConfirm': 'Sind Sie sicher, dass Sie dieses Produkt löschen möchten?',
    'products.deleteSuccess': 'Produkt erfolgreich gelöscht',
    'products.editSuccess': 'Produkt erfolgreich aktualisiert',
    'products.reminderSuccess': 'Erinnerung erfolgreich erstellt',
    
    // Common
    'common.save': 'Speichern',
    'common.cancel': 'Abbrechen',
    'common.close': 'Schließen',
    'common.loading': 'Lädt...',
    'common.error': 'Ein Fehler ist aufgetreten',
    
    // Not Found
    'notFound.title': 'Seite Nicht Gefunden',
    'notFound.message': 'Die gesuchte Seite existiert nicht.',
    'notFound.backToHome': 'Zurück Zur Hauptseite',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(
    (localStorage.getItem('language') as Language) || 'en'
  );

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
