import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Volume2, Flame, Trophy, CheckCircle2, XCircle,
  Share2, Sparkles, BookOpen, BrainCircuit, ArrowRight,
  RotateCcw, Crown, Check, Copy, X, Loader2, LogOut, User, ShieldCheck, FileText, ExternalLink, Search, Keyboard, Compass, Camera, Pencil, Coins, Lightbulb, ShoppingBag, Heart, HelpCircle, MessageCircle, Send, Plus, Trash2, ClipboardList, Snowflake, Puzzle, Lock, ArrowLeft, Zap, Home, Award, Library, ChevronRight, AlertTriangle
} from 'lucide-react';
import { GRAMMAR_LESSONS as GRAMMAR_LESSONS_A1 } from './grammarData';
import { GRAMMAR_LESSONS_A2 } from './grammarDataA2';
import { GRAMMAR_LESSONS_B1 } from './grammarDataB1';
import { GRAMMAR_LESSONS_B2 } from './grammarDataB2';

const GRAMMAR_LESSONS = [
  ...GRAMMAR_LESSONS_A1,
  ...GRAMMAR_LESSONS_A2,
  ...GRAMMAR_LESSONS_B1,
  ...GRAMMAR_LESSONS_B2,
];

const SUPABASE_URL = 'https://vdjduptyloghojeqaglw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_L9Gw77mlbgOdzYt4-a6nEA_ZqeNxiui';
const MONO_JAR_URL = 'https://send.monobank.ua/jar/6yGqswy7kR';
const LEVEL_TEST_URL = 'https://sites.google.com/view/deutschmitdmytro/full-page-embed';
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const FREE_WORDS_LIMIT = 5;
const FREE_DAILY_AI_LIMIT = 10;
const HUNGER_DROP_INTERVAL_MS = 10 * 60 * 1000;

const normalizeSpeechText = (rawText) => {
  let text = (rawText || '').trim();
  text = text.replace(/ciao/gi, 'Tschau');
  if (text.toLowerCase() === 'tschau') {
    return '... Tschau!';
  }
  return text;
};

const PRIVACY_TEXT = [
  { title: '1. Загальні положення', body: 'Ця Політика конфіденційності визначає порядок обробки персональних даних користувачів платформи deutsch mit Dmytro, володільцем якої є Горішняк Дмитро Володимирович.' },
  { title: '2. Які дані збираються', body: 'Для створення акаунта та збереження навчального прогресу збираються лише email, ім’я профілю, фото аватара, зашифрований хеш пароля та статистика навчання (бали XP, монети, прогрес улюбленця, вивчені слова, власний словник, статус підписки).' },
  { title: '3. Платіжні дані', body: 'Сервіс не зберігає дані банківських карток. Оплата відбувається на захищеній сторінці сертифікованого платіжного провайдера.' },
  { title: '4. Захист та видалення даних', body: 'Дані зберігаються у захищеній базі Supabase (HTTPS/TLS, Row Level Security) згідно із законодавством України та GDPR. Запит на видалення даних: sirobabadima9@gmail.com.' }
];

const OFFER_TEXT = [
  { title: '1. Предмет договору', body: 'Виконавець (Горішняк Дмитро Володимирович) надає Користувачеві доступ до інтерактивного тренажера німецької мови deutsch mit Dmytro на умовах обраного тарифу PRO.' },
  { title: '2. Порядок надання доступу', body: 'Ознайомчий доступ (перші 5 слів у кожній категорії всіх рівнів A1–B2 — усього 60 слів та базові уроки граматики) надається безкоштовно. Повний доступ до всієї бази слів і граматики рівнів A1–B2 активується після оплати на 1, 3 або 6 місяців.' },
  { title: '3. Повернення коштів', body: 'Оскільки цифровий доступ надається миттєво у повному обсязі, повернення коштів можливе протягом 14 днів лише у разі технічної неможливості надання доступу з вини Виконавця. Контакт: sirobabadima9@gmail.com.' }
];

const FALLBACK_DATA = [
  { id: 1, level: 'A1', category: 'colloquial', article: 'der', word: 'Kumpel', plural: 'die Kumpels', translation: 'приятель, друзяка', example: 'Mein Kumpel kommt heute Abend vorbei.', exampleUa: 'Мій приятель завітає сьогодні ввечері.' },
  { id: 2, level: 'A1', category: 'exam', article: 'die', word: 'Anmeldung', plural: 'die Anmeldungen', translation: 'реєстрація, прописка', example: 'Für den Kurs braucht man eine Anmeldung.', exampleUa: 'Для курсу потрібна реєстрація.' },
  { id: 3, level: 'A1', category: 'official', article: 'der', word: 'Ausweis', plural: 'die Ausweise', translation: 'посвідчення особи', example: 'Zeigen Sie bitte Ihren Ausweis an der Kasse.', exampleUa: 'Покажіть, будь ласка, ваше посвідчення на касі.' },
  { id: 4, level: 'A2', category: 'colloquial', article: 'die', word: 'Lust', plural: '', translation: 'бажання, охота', example: 'Hast du heute Lust auf Kino?', exampleUa: 'Маєш сьогодні бажання піти в кіно?' },
  { id: 5, level: 'B1', category: 'exam', article: 'der', word: 'Vorteil', plural: 'die Vorteile', translation: 'перевага', example: 'Ein großer Vorteil ist die flexible Arbeitszeit.', exampleUa: 'Великою перевагою є гнучкий робочий графік.' },
  { id: 6, level: 'B2', category: 'official', article: 'die', word: 'Voraussetzung', plural: 'die Voraussetzungen', translation: 'передумова, вимога', example: 'Gute Deutschkenntnisse sind eine wichtige Voraussetzung.', exampleUa: 'Добре знання німецької є важливою вимогою.' }
];

const LEVELS = ['A1', 'A2', 'B1', 'B2'];

const LEVEL_STYLES = {
  A1: {
    subtitle: 'Старт',
    activeBtn: 'bg-emerald-700 text-white border-emerald-700 shadow-md shadow-emerald-900/15',
    idleBtn: 'bg-emerald-50/90 text-emerald-950 border-emerald-200/80 hover:bg-emerald-100/80',
    badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    bar: 'bg-emerald-600',
    activeCat: 'bg-emerald-50/80 border-emerald-500 text-stone-900 shadow-xs',
    checkColor: 'text-emerald-700',
  },
  A2: {
    subtitle: 'База',
    activeBtn: 'bg-teal-700 text-white border-teal-700 shadow-md shadow-teal-900/15',
    idleBtn: 'bg-teal-50/90 text-teal-950 border-teal-200/80 hover:bg-teal-100/80',
    badge: 'bg-teal-100 text-teal-900 border-teal-200',
    bar: 'bg-teal-600',
    activeCat: 'bg-teal-50/80 border-teal-500 text-stone-900 shadow-xs',
    checkColor: 'text-teal-700',
  },
  B1: {
    subtitle: 'Середній',
    activeBtn: 'bg-amber-500 text-stone-950 border-amber-500 shadow-md shadow-amber-500/20',
    idleBtn: 'bg-amber-50/90 text-amber-950 border-amber-200/80 hover:bg-amber-100/80',
    badge: 'bg-amber-100 text-amber-950 border-amber-200',
    bar: 'bg-amber-500',
    activeCat: 'bg-amber-50/90 border-amber-500 text-stone-900 shadow-xs',
    checkColor: 'text-amber-600',
  },
  B2: {
    subtitle: 'Впевнений',
    activeBtn: 'bg-[#0F2922] text-amber-300 border-[#0F2922] shadow-md shadow-stone-900/20',
    idleBtn: 'bg-stone-100 text-stone-900 border-stone-300 hover:bg-stone-200/70',
    badge: 'bg-[#0F2922] text-amber-300 border-[#0F2922]',
    bar: 'bg-[#0F2922]',
    activeCat: 'bg-stone-100 border-[#0F2922] text-stone-900 shadow-xs',
    checkColor: 'text-[#0F2922]',
  },
  OWN: {
    subtitle: 'Мій словник',
    activeBtn: 'bg-rose-600 text-white border-rose-600',
    idleBtn: 'bg-rose-50 text-rose-900 border-rose-200',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    bar: 'bg-rose-500',
    activeCat: 'bg-rose-50 border-rose-400 text-stone-900',
    checkColor: 'text-rose-600',
  },
};

const CATEGORIES = [
  { id: 'colloquial', label: 'Розмовна', icon: '💬' },
  { id: 'exam', label: 'Для іспитів', icon: '🎓' },
  { id: 'official', label: 'Офіційна', icon: '💼' }
];

const ARTICLES = ['der', 'die', 'das'];
const UMLAUT_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

const PLANS = [
  { id: '1m', months: 1, title: '1 місяць', price: 169, oldPrice: null, discount: null, perMonth: 169 },
  { id: '3m', months: 3, title: '3 місяці', price: 482, oldPrice: 507, discount: '-5%', perMonth: 161, popular: true },
  { id: '6m', months: 6, title: '6 місяців', price: 913, oldPrice: 1014, discount: '-10%', perMonth: 152 }
];

const CAT_STAGES = [
  { level: 1, minXp: 0, title: 'Кошеня-початківець', emoji: '🐱', badge: 'Рівень 1' },
  { level: 2, minXp: 100, title: 'Допитливий мурчик', emoji: '😺', badge: 'Рівень 2' },
  { level: 3, minXp: 300, title: 'Кіт-словничок', emoji: '😸', badge: 'Рівень 3' },
  { level: 4, minXp: 650, title: 'Берлінський поліглот', emoji: '😼', badge: 'Рівень 4' },
  { level: 5, minXp: 1200, title: 'Магістр deutsch mit Dmytro', emoji: '🦁', badge: 'Рівень 5' }
];

const SHOP_ITEMS = [
  { id: 'milk', type: 'food', icon: '🥛', name: 'Тепле молочко', desc: '+20% ситості, +15 досвіду кота', price: 25, hunger: 20, petXp: 15 },
  { id: 'brezel', type: 'food', icon: '🥨', name: 'Німецький брецель', desc: '+35% ситості, +30 досвіду кота', price: 50, hunger: 35, petXp: 30 },
  { id: 'salmon', type: 'food', icon: '🍣', name: 'Філе лосося', desc: '+60% ситості, +55 досвіду кота', price: 95, hunger: 60, petXp: 55 },
  { id: 'cake', type: 'food', icon: '🍰', name: 'Шварцвальдський торт', desc: '100% ситості, +90 досвіду кота', price: 150, hunger: 100, petXp: 90 },
  { id: 'yarn', type: 'toy', icon: '🧶', name: 'Клубок вовни', desc: '+15% ситості, +45 досвіду кота', price: 70, hunger: 15, petXp: 45 },
  { id: 'laser', type: 'toy', icon: '🔦', name: 'Лазерна указка', desc: '+10% ситості, +80 досвіду кота', price: 120, hunger: 10, petXp: 80 },
  { id: 'acc_scarf', type: 'accessory', icon: '🧣', name: 'Шарф Німеччини', desc: 'Класичний триколор на шию кота', price: 250, petXp: 60 },
  { id: 'acc_glasses', type: 'accessory', icon: '👓', name: 'Окуляри розумника', desc: 'Образ справжнього філолога', price: 450, petXp: 100 },
  { id: 'acc_hat', type: 'accessory', icon: '🎩', name: 'Баварський капелюх', desc: 'Традиційний стиль із Мюнхена', price: 750, petXp: 160 },
  { id: 'acc_headphones', type: 'accessory', icon: '🎧', name: 'Навушники поліглота', desc: 'Для ідеального аудіювання Goethe/telc', price: 1100, petXp: 230 },
  { id: 'acc_bowtie', type: 'accessory', icon: '🎀', name: 'Оксамитовий метелик', desc: 'Святковий дрес-код для іспиту C1', price: 1450, petXp: 300 },
  { id: 'acc_robe', type: 'accessory', icon: '🎓', name: 'Академічна мантія', desc: 'Атрибут випускника університету', price: 1950, petXp: 420 },
  { id: 'acc_crown', type: 'accessory', icon: '👑', name: 'Золота корона магістра', desc: 'Королівський статус у німецькій', price: 2600, petXp: 550 },
  { id: 'acc_castle', type: 'accessory', icon: '🏰', name: 'Замок Нойшванштайн', desc: 'Легендарна резиденція для кота', price: 3500, petXp: 800 },
];

const DEFAULT_PET = {
  name: 'Schnurri',
  hunger: 80,
  xp: 0,
  feedsCount: 0,
  hintsUsed: 0,
  coinsSpent: 0,
  spellingDone: 0,
  ownedItems: [],
  equippedAccessory: null,
  freeHintDate: null,
  hintsDate: null,
  hintsTodayCount: 0,
  lastFedDate: null,
  lastDecayDate: null,
  lastDecayAt: null,
  completedGrammarIds: [],
  dailyMixDate: null,
  errorBank: []
};

const QUICK_AI_PROMPTS = [
  'Які є синоніми до слова Tschüss?',
  'Як швидко запам’ятовувати артиклі der, die, das?',
  'Як працює підписка PRO та монети?'
];

const ACHIEVEMENTS = [
  { id: 'first_step', icon: '🚀', title: 'Перший крок', desc: 'Почати навчання на платформі', check: (s) => s.streakDays >= 1 || s.learnedCount >= 1, getProgress: (s) => ({ current: Math.min(Math.max(s.streakDays, s.learnedCount), 1), target: 1 }) },
  { id: 'words_10', icon: '📖', title: 'Перша десятка', desc: 'Вивчити 10 німецьких слів', check: (s) => s.learnedCount >= 10, getProgress: (s) => ({ current: Math.min(s.learnedCount, 10), target: 10 }) },
  { id: 'words_25', icon: '🧠', title: 'Впевнений словник', desc: 'Вивчити 25 німецьких слів', check: (s) => s.learnedCount >= 25, getProgress: (s) => ({ current: Math.min(s.learnedCount, 25), target: 25 }) },
  { id: 'words_50', icon: '📚', title: 'Пів сотні в активі', desc: 'Вивчити 50 німецьких слів', check: (s) => s.learnedCount >= 50, getProgress: (s) => ({ current: Math.min(s.learnedCount, 50), target: 50 }) },
  { id: 'words_100', icon: '💯', title: 'Сотня слів', desc: 'Вивчити 100 німецьких слів', check: (s) => s.learnedCount >= 100, getProgress: (s) => ({ current: Math.min(s.learnedCount, 100), target: 100 }) },
  { id: 'words_200', icon: '🎓', title: 'Словниковий запас PRO', desc: 'Вивчити 200 німецьких слів', check: (s) => s.learnedCount >= 200, getProgress: (s) => ({ current: Math.min(s.learnedCount, 200), target: 200 }) },
  { id: 'words_300', icon: '🏛️', title: 'Енциклопедія слів', desc: 'Вивчити 300 німецьких слів', check: (s) => s.learnedCount >= 300, getProgress: (s) => ({ current: Math.min(s.learnedCount, 300), target: 300 }) },
  { id: 'words_500', icon: '👑', title: 'Повна база майстра', desc: 'Вивчити 500+ слів із бази', check: (s) => s.learnedCount >= 500, getProgress: (s) => ({ current: Math.min(s.learnedCount, 500), target: 500 }) },

  { id: 'grammar_1', icon: '🧩', title: 'Перша граматика', desc: 'Пройти перший урок граматики', check: (s) => s.grammarCompletedCount >= 1, getProgress: (s) => ({ current: Math.min(s.grammarCompletedCount, 1), target: 1 }) },
  { id: 'grammar_5', icon: '📐', title: 'Будівельник речень', desc: 'Засвоїти 5 граматичних тем', check: (s) => s.grammarCompletedCount >= 5, getProgress: (s) => ({ current: Math.min(s.grammarCompletedCount, 5), target: 5 }) },

  { id: 'xp_100', icon: '⚡', title: 'Розминка', desc: 'Набрати 100 балів XP', check: (s) => s.xp >= 100, getProgress: (s) => ({ current: Math.min(s.xp, 100), target: 100 }) },
  { id: 'xp_300', icon: '✨', title: 'Перші 300 XP', desc: 'Набрати 300 балів XP', check: (s) => s.xp >= 300, getProgress: (s) => ({ current: Math.min(s.xp, 300), target: 300 }) },
  { id: 'xp_500', icon: '🔥', title: 'Пів тисячі балів', desc: 'Набрати 500 балів XP', check: (s) => s.xp >= 500, getProgress: (s) => ({ current: Math.min(s.xp, 500), target: 500 }) },
  { id: 'xp_1000', icon: '🏆', title: 'Тисячник', desc: 'Набрати 1 000 балів XP', check: (s) => s.xp >= 1000, getProgress: (s) => ({ current: Math.min(s.xp, 1000), target: 1000 }) },
  { id: 'xp_2500', icon: '💎', title: 'Марафонець XP', desc: 'Набрати 2 500 балів XP', check: (s) => s.xp >= 2500, getProgress: (s) => ({ current: Math.min(s.xp, 2500), target: 2500 }) },
  { id: 'xp_5000', icon: '🇩🇪', title: 'Легенда deutsch mit Dmytro', desc: 'Набрати 5 000 балів XP', check: (s) => s.xp >= 5000, getProgress: (s) => ({ current: Math.min(s.xp, 5000), target: 5000 }) },
  { id: 'xp_10000', icon: '🌟', title: 'Гросмейстер німецької', desc: 'Набрати 10 000 балів XP', check: (s) => s.xp >= 10000, getProgress: (s) => ({ current: Math.min(s.xp, 10000), target: 10000 }) },

  { id: 'streak_3', icon: '🕯️', title: 'Три дні поспіль', desc: 'Тримати серію 3 дні', check: (s) => s.streakDays >= 3, getProgress: (s) => ({ current: Math.min(s.streakDays, 3), target: 3 }) },
  { id: 'streak_7', icon: '📅', title: 'Тиждень без пропусків', desc: 'Тримати серію 7 днів поспіль', check: (s) => s.streakDays >= 7, getProgress: (s) => ({ current: Math.min(s.streakDays, 7), target: 7 }) },
  { id: 'streak_14', icon: '💪', title: 'Два тижні дисципліни', desc: 'Тримати серію 14 днів поспіль', check: (s) => s.streakDays >= 14, getProgress: (s) => ({ current: Math.min(s.streakDays, 14), target: 14 }) },
  { id: 'streak_30', icon: '🏅', title: 'Місяць німецької', desc: 'Тримати серію 30 днів поспіль', check: (s) => s.streakDays >= 30, getProgress: (s) => ({ current: Math.min(s.streakDays, 30), target: 30 }) },
  { id: 'streak_60', icon: '🌋', title: 'Залізна звичка', desc: 'Тримати серію 60 днів поспіль', check: (s) => s.streakDays >= 60, getProgress: (s) => ({ current: Math.min(s.streakDays, 60), target: 60 }) },

  { id: 'level_a2', icon: '🎯', title: 'Знавець A2', desc: 'Вивчити перше слово рівня A2', check: (s) => s.hasLevelA2, getProgress: (s) => ({ current: s.hasLevelA2 ? 1 : 0, target: 1 }) },
  { id: 'level_b', icon: '🚀', title: 'Рівень B1–B2 у грі', desc: 'Вивчити перше слово рівня B1 або B2', check: (s) => s.hasLevelB1OrB2, getProgress: (s) => ({ current: s.hasLevelB1OrB2 ? 1 : 0, target: 1 }) },
  { id: 'pro_member', icon: '👑', title: 'Учень PRO', desc: 'Активувати повний абонемент PRO', check: (s) => s.isPro, getProgress: (s) => ({ current: s.isPro ? 1 : 0, target: 1 }) },

  { id: 'cat_feed_1', icon: '🥛', title: 'Перший сніданок кота', desc: 'Погодувати або погратися з котом уперше', check: (s) => s.feedsCount >= 1, getProgress: (s) => ({ current: Math.min(s.feedsCount, 1), target: 1 }) },
  { id: 'cat_feed_5', icon: '🥨', title: 'Турботливий господар', desc: 'Погодувати кота 5 разів', check: (s) => s.feedsCount >= 5, getProgress: (s) => ({ current: Math.min(s.feedsCount, 5), target: 5 }) },
  { id: 'cat_feed_15', icon: '🍣', title: 'Шеф-кухар для кота', desc: 'Погодувати кота 15 разів', check: (s) => s.feedsCount >= 15, getProgress: (s) => ({ current: Math.min(s.feedsCount, 15), target: 15 }) },
  { id: 'cat_feed_30', icon: '🍽️', title: 'Мішленівський кіт', desc: 'Погодувати кота 30 разів', check: (s) => s.feedsCount >= 30, getProgress: (s) => ({ current: Math.min(s.feedsCount, 30), target: 30 }) },
  { id: 'cat_full', icon: '😻', title: 'Повне муркотіння', desc: 'Довести ситість кота до 100%', check: (s) => s.catHunger >= 100, getProgress: (s) => ({ current: Math.min(s.catHunger, 100), target: 100 }) },
  { id: 'cat_lvl_2', icon: '😺', title: 'Кіт підріс', desc: 'Прокачати кота до 2-го рівня', check: (s) => s.catLevel >= 2, getProgress: (s) => ({ current: Math.min(s.catLevel, 2), target: 2 }) },
  { id: 'cat_lvl_3', icon: '😸', title: 'Кіт-словничок', desc: 'Прокачати кота до 3-го рівня', check: (s) => s.catLevel >= 3, getProgress: (s) => ({ current: Math.min(s.catLevel, 3), target: 3 }) },
  { id: 'cat_lvl_5', icon: '🦁', title: 'Легендарний кіт', desc: 'Прокачати кота до 5-го рівня', check: (s) => s.catLevel >= 5, getProgress: (s) => ({ current: Math.min(s.catLevel, 5), target: 5 }) },

  { id: 'cat_acc_1', icon: '🧣', title: 'Перша обновка', desc: 'Купити перший аксесуар для кота', check: (s) => s.accessoriesCount >= 1, getProgress: (s) => ({ current: Math.min(s.accessoriesCount, 1), target: 1 }) },
  { id: 'cat_acc_4', icon: '🎩', title: 'Кіт-модник', desc: 'Зібрати 4 аксесуари для кота', check: (s) => s.accessoriesCount >= 4, getProgress: (s) => ({ current: Math.min(s.accessoriesCount, 4), target: 4 }) },
  { id: 'cat_acc_8', icon: '🏰', title: 'Повний гардероб кота', desc: 'Зібрати всі 8 преміум-аксесуарів', check: (s) => s.accessoriesCount >= 8, getProgress: (s) => ({ current: Math.min(s.accessoriesCount, 8), target: 8 }) },

  { id: 'coins_200', icon: '🪙', title: 'Перші 200 монет', desc: 'Мати 200 монет на балансі', check: (s) => s.coins >= 200, getProgress: (s) => ({ current: Math.min(s.coins, 200), target: 200 }) },
  { id: 'coins_1000', icon: '💰', title: 'Скарбничка поліглота', desc: 'Накопичити 1 000 монет на балансі', check: (s) => s.coins >= 1000, getProgress: (s) => ({ current: Math.min(s.coins, 1000), target: 1000 }) },
  { id: 'coins_spent_300', icon: '🛍️', title: 'Щедрий власник', desc: 'Витратити 300 монет у крамничці кота', check: (s) => s.coinsSpent >= 300, getProgress: (s) => ({ current: Math.min(s.coinsSpent, 300), target: 300 }) },
  { id: 'coins_spent_1000', icon: '🏦', title: 'VIP-клієнт крамнички', desc: 'Витратити 1 000 монет на догляд за котом', check: (s) => s.coinsSpent >= 1000, getProgress: (s) => ({ current: Math.min(s.coinsSpent, 1000), target: 1000 }) },
  { id: 'coins_spent_3000', icon: '💎', title: 'Меценат котика', desc: 'Витратити 3 000 монет у крамничці', check: (s) => s.coinsSpent >= 3000, getProgress: (s) => ({ current: Math.min(s.coinsSpent, 3000), target: 3000 }) },

  { id: 'hint_1', icon: '💡', title: 'Мяу-підказка', desc: 'Попросити підказку у кота під час вправи', check: (s) => s.hintsUsed >= 1, getProgress: (s) => ({ current: Math.min(s.hintsUsed, 1), target: 1 }) },
  { id: 'hint_10', icon: '🔮', title: 'Робота в команді', desc: 'Використати підказку кота 10 разів', check: (s) => s.hintsUsed >= 10, getProgress: (s) => ({ current: Math.min(s.hintsUsed, 10), target: 10 }) },

  { id: 'spell_1', icon: '✍️', title: 'Без жодної помилки', desc: 'Написати перше слово у режимі Правопис', check: (s) => s.spellingDone >= 1, getProgress: (s) => ({ current: Math.min(s.spellingDone, 1), target: 1 }) },
  { id: 'spell_15', icon: '🎯', title: 'Майстер артиклів та умлаутів', desc: 'Правильно написати 15 слів у Правописі', check: (s) => s.spellingDone >= 15, getProgress: (s) => ({ current: Math.min(s.spellingDone, 15), target: 15 }) },

  { id: 'custom_1', icon: '📝', title: 'Особистий нотатник', desc: 'Додати перше власне слово у приватний словник', check: (s) => s.customWordsCount >= 1, getProgress: (s) => ({ current: Math.min(s.customWordsCount, 1), target: 1 }) },
  { id: 'custom_15', icon: '📒', title: 'Авторський словник', desc: 'Зібрати 15 власних слів у приватному словнику', check: (s) => s.customWordsCount >= 15, getProgress: (s) => ({ current: Math.min(s.customWordsCount, 15), target: 15 }) },
];

const getLocalDateStr = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const applyCatTimeDecay = (petObj) => {
  const now = Date.now();
  const today = getLocalDateStr();
  const base = { ...DEFAULT_PET, ...(petObj || {}) };

  let lastTs = base.lastDecayAt ? Date.parse(base.lastDecayAt) : NaN;

  if (Number.isNaN(lastTs)) {
    const legacyDate = base.lastDecayDate || base.lastFedDate;
    if (legacyDate) {
      const parts = String(legacyDate).split('-').map(Number);
      if (parts.length === 3 && !parts.some(Number.isNaN)) {
        lastTs = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0).getTime();
      }
    }
  }

  if (Number.isNaN(lastTs)) {
    return {
      pet: { ...base, lastDecayDate: today, lastDecayAt: new Date(now).toISOString() },
      daysMissed: 0,
      hungerDropped: 0,
    };
  }

  const elapsedMs = Math.max(0, now - lastTs);
  const drop = Math.floor(elapsedMs / HUNGER_DROP_INTERVAL_MS);

  if (drop <= 0) {
    return {
      pet: { ...base, lastDecayAt: new Date(lastTs).toISOString() },
      daysMissed: 0,
      hungerDropped: 0,
    };
  }

  const prevHunger = base.hunger ?? 80;
  const nextHunger = Math.max(10, prevHunger - drop);
  const updatedLastTs = lastTs + drop * HUNGER_DROP_INTERVAL_MS;

  return {
    pet: {
      ...base,
      hunger: nextHunger,
      lastDecayDate: today,
      lastDecayAt: new Date(updatedLastTs).toISOString(),
    },
    daysMissed: Math.floor(elapsedMs / 86400000),
    hungerDropped: Math.max(0, prevHunger - nextHunger),
  };
};

const buildCatGreeting = (petObj, daysMissed = 0, hungerDropped = 0) => {
  const name = petObj?.name || 'Schnurri';
  const hunger = petObj?.hunger ?? 80;
  const hour = new Date().getHours();

  let timeGreeting = 'Guten Tag! ☀️';
  if (hour >= 5 && hour < 12) timeGreeting = 'Guten Morgen! ☕';
  else if (hour >= 18 && hour < 23) timeGreeting = 'Guten Abend! 🌙';
  else if (hour >= 23 || hour < 5) timeGreeting = 'Gute Nacht! 🦉';

  if (daysMissed >= 1 && hungerDropped > 0) {
    return `${timeGreeting} Ти не заходив ${daysMissed} дн., ситість впала до ${hunger}%. Погодуєш ${name}? 🥨`;
  }
  if (hunger <= 30) {
    return `${timeGreeting} Мяу... ${name} дуже зголоднів (${hunger}%). Заглянь у крамничку! 🥛`;
  }
  if (hunger < 70) {
    return `${timeGreeting} ${name} чекає на тебе! Підгодуй до 70%, щоб відкрити безкоштовну підказку 💡`;
  }
  if (hour >= 5 && hour < 12) {
    return `${timeGreeting} ${name} ситий (${hunger}%) і готовий до ранкової порції німецької! 🐾`;
  }
  return `${timeGreeting} ${name} ситий (${hunger}%) і готовий вчити нові слова разом із тобою! 🐾`;
};

const resolveStreakOnLoad = (savedStreak, savedDate) => {
  const today = getLocalDateStr();
  const numStreak = Math.max(Number(savedStreak) || 0, 1);
  return {
    streak: numStreak,
    lastActiveDate: savedDate || null,
    isFrozenToday: savedDate !== today,
  };
};

const advanceStreakOnActivity = (currentStreak, lastActiveDate) => {
  const today = getLocalDateStr();
  const numStreak = Math.max(Number(currentStreak) || 0, 1);

  if (lastActiveDate === today) {
    return { streak: numStreak, lastActiveDate: today, isFrozenToday: false };
  }

  return {
    streak: numStreak + 1,
    lastActiveDate: today,
    isFrozenToday: false,
  };
};

const formatProUntilDate = (isoString) => {
  if (!isoString) return 'Безстроковий доступ';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return `до ${date.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' })}`;
};

const getCatStageInfo = (petXp = 0) => {
  let current = CAT_STAGES[0];
  let next = null;
  for (let i = 0; i < CAT_STAGES.length; i++) {
    if (petXp >= CAT_STAGES[i].minXp) {
      current = CAT_STAGES[i];
      next = CAT_STAGES[i + 1] || null;
    }
  }
  const progressPercent = next
    ? Math.min(100, Math.round(((petXp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progressPercent };
};

const buildCatHint = (wordObj, currentMode) => {
  if (!wordObj) return 'Обери слово, і я підкажу!';
  const w = (wordObj.word || '').trim();
  const art = (wordObj.article || '').trim().toLowerCase();

  if (currentMode === 'quiz') {
    if (wordObj.example) {
      return `Контекст із життя: «${wordObj.example}»`;
    }
    return `Це слово рівня ${wordObj.level}, перша літера перекладу: «${(wordObj.translation || '')[0] || ''}...»`;
  }

  const tips = [];
  if (art === 'der') tips.push('Чоловічий рід (der)');
  if (art === 'die') {
    if (w.endsWith('ung') || w.endsWith('heit') || w.endsWith('keit') || w.endsWith('schaft')) {
      tips.push('Закінчення вказує на жіночий рід (die)');
    } else {
      tips.push('Жіночий рід (die)');
    }
  }
  if (art === 'das') tips.push('Середній рід (das)');

  if (w.length >= 2) {
    tips.push(`Починається на «${w.slice(0, 2)}...» (${w.length} літер)`);
  }
  if (/[äöüßÄÖÜ]/.test(w)) {
    tips.push('У слові є умлаут або ß!');
  }
  return tips.join(' • ');
};

const buildSessionAdvice = (results) => {
  const wrong = results.filter((r) => !r.isCorrect);
  if (wrong.length === 0) {
    return 'Бездоганний результат! Жодної помилки — можеш переходити до наступної теми або закріпити слова у картках.';
  }
  const articleMistakes = wrong.filter((r) => r.reason === 'article').length;
  const spellingMistakes = wrong.filter((r) => r.reason === 'spelling').length;
  const tips = [];
  if (articleMistakes > 0) {
    tips.push(`Артиклі (${articleMistakes} помил.): запам’ятовуй іменник одразу разом із der/die/das та звертай увагу на суфікси (-ung, -heit, -keit → завжди die).`);
  }
  if (spellingMistakes > 0) {
    tips.push(`Правопис (${spellingMistakes} помил.): перевір велику першу літеру в німецьких іменниках та умлаути (ä, ö, ü, ß).`);
  }
  if (tips.length === 0) {
    tips.push('Зверни увагу на точний переклад у контексті речення — прослухай озвучення кожного помилкового слова ще 2–3 рази.');
  }
  return tips.join(' ');
};

const resizeAvatarFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const size = 240;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = event.target?.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function App() {
  const [vocabulary, setVocabulary] = useState(FALLBACK_DATA);
  const [loading, setLoading] = useState(true);

  // Головна навігація кабінету: 'dashboard' | 'vocabulary' | 'grammar' | 'errors' | 'pet' | 'dictionary' | 'achievements'
  const [activeNav, setActiveNav] = useState('dashboard');
  const [errorFilter, setErrorFilter] = useState('all'); // 'all' | 'word' | 'grammar'
  const [activeErrorTrainItem, setActiveErrorTrainItem] = useState(null);
  const [errorTrainAnswer, setErrorTrainAnswer] = useState(null);
  const [errorTrainBuiltTokens, setErrorTrainBuiltTokens] = useState([]);
  const [errorTrainFillInput, setErrorTrainFillInput] = useState('');
  const [errorTrainOptions, setErrorTrainOptions] = useState([]);

  const [grammarLevel, setGrammarLevel] = useState('A1');
  const [activeGrammarLesson, setActiveGrammarLesson] = useState(null);
  const [grammarStep, setGrammarStep] = useState('rule');
  const [grammarExIndex, setGrammarExIndex] = useState(0);
  const [grammarAnswerInput, setGrammarAnswerInput] = useState('');
  const [grammarBuiltTokens, setGrammarBuiltTokens] = useState([]);
  const [grammarChecked, setGrammarChecked] = useState(null);
  const [grammarCorrectCount, setGrammarCorrectCount] = useState(0);
  const [grammarQueue, setGrammarQueue] = useState([]);
  const [grammarRemedialTopics, setGrammarRemedialTopics] = useState([]);
  const [openGrammarAccordions, setOpenGrammarAccordions] = useState({});
  const [showFullRuleBox, setShowFullRuleBox] = useState(false);
  const grammarInputRef = useRef(null);

  const toggleGrammarAccordion = (key) => {
    setOpenGrammarAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const [dailyMixItems, setDailyMixItems] = useState([]);
  const [dailyMixIndex, setDailyMixIndex] = useState(0);
  const [dailyMixFlipped, setDailyMixFlipped] = useState(false);
  const [dailyMixAnswer, setDailyMixAnswer] = useState(null);
  const [dailyMixBuiltTokens, setDailyMixBuiltTokens] = useState([]);
  const [dailyMixFillInput, setDailyMixFillInput] = useState('');
  const [dailyMixCompleted, setDailyMixCompleted] = useState(false);

  const [showOnboarding, setShowOnboarding] = useState(() => localStorage.getItem('dmd_hide_intro') !== 'true');

  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [authError, setAuthError] = useState('');

  const [legalModal, setLegalModal] = useState(null);
  const [achFilter, setAchFilter] = useState('all');
  const [dictSubTab, setDictSubTab] = useState('base');
  const [dictSearch, setDictSearch] = useState('');
  const [dictLevelFilter, setDictLevelFilter] = useState('ALL');

  const [customWords, setCustomWords] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dmd_custom_words') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [newCustomArticle, setNewCustomArticle] = useState('');
  const [newCustomWord, setNewCustomWord] = useState('');
  const [newCustomTranslation, setNewCustomTranslation] = useState('');
  const [newCustomExample, setNewCustomExample] = useState('');
  const [practiceCustomMode, setPracticeCustomMode] = useState(false);

  const [fullName, setFullName] = useState(() => localStorage.getItem('dmd_full_name') || '');
  const [nameDraft, setNameDraft] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(() => localStorage.getItem('dmd_avatar_url') || '');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState('');
  const avatarInputRef = useRef(null);

  const [selectedLevel, setSelectedLevel] = useState('A1');
  const [selectedCategory, setSelectedCategory] = useState('colloquial');
  const [reviewLearnedInModule, setReviewLearnedInModule] = useState(false);
  const [practiceAllLearnedMode, setPracticeAllLearnedMode] = useState(false);
  const [practiceLevelFilter, setPracticeLevelFilter] = useState('ALL');
  const [mistakeOnlyWords, setMistakeOnlyWords] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef(null);

  const [mode, setMode] = useState('cards');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [sessionResults, setSessionResults] = useState([]);
  const [showSessionSummary, setShowSessionSummary] = useState(false);

  const [xp, setXp] = useState(() => Number(localStorage.getItem('dmd_xp')) || 0);
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem('dmd_coins');
    return saved !== null ? Number(saved) : (Number(localStorage.getItem('dmd_xp')) || 0);
  });
  const [xpGain, setXpGain] = useState(null);

  const initialCatState = useMemo(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dmd_pet') || 'null');
      return applyCatTimeDecay(saved);
    } catch {
      return applyCatTimeDecay(null);
    }
  }, []);

  const [pet, setPet] = useState(initialCatState.pet);
  const [isEditingPetName, setIsEditingPetName] = useState(false);
  const [petNameDraft, setPetNameDraft] = useState('');
  const [catReaction, setCatReaction] = useState(() =>
    buildCatGreeting(initialCatState.pet, initialCatState.daysMissed, initialCatState.hungerDropped)
  );
  const [activeHint, setActiveHint] = useState('');

  useEffect(() => {
    const recalculateHunger = () => {
      setPet((prev) => {
        const res = applyCatTimeDecay(prev);
        return res.hungerDropped > 0 ? res.pet : prev;
      });
    };

    recalculateHunger();
    const timer = setInterval(recalculateHunger, 15000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        recalculateHunger();
      }
    };

    window.addEventListener('focus', recalculateHunger);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', recalculateHunger);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const [showAiChat, setShowAiChat] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: 'Hallo! Я ШІ-помічник deutsch mit Dmytro. Підкажу синоніми слів, різницю між стилями чи правила платформи. (Під час тестів не підказую поточне слово 😉)'
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiUsageToday, setAiUsageToday] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dmd_ai_usage') || '{}');
      return saved.date === getLocalDateStr() ? (saved.count || 0) : 0;
    } catch {
      return 0;
    }
  });
  const aiChatEndRef = useRef(null);

  useEffect(() => {
    if (showAiChat) {
      aiChatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, showAiChat]);

  const [streak, setStreak] = useState(() => {
    const savedStreak = Number(localStorage.getItem('dmd_streak')) || 1;
    const savedDate = localStorage.getItem('dmd_last_active');
    return resolveStreakOnLoad(savedStreak, savedDate).streak;
  });
  const [lastActiveDate, setLastActiveDate] = useState(() => {
    const savedStreak = Number(localStorage.getItem('dmd_streak')) || 1;
    const savedDate = localStorage.getItem('dmd_last_active');
    return resolveStreakOnLoad(savedStreak, savedDate).lastActiveDate;
  });
  const lastActiveDateRef = useRef(lastActiveDate);
  useEffect(() => {
    lastActiveDateRef.current = lastActiveDate;
  }, [lastActiveDate]);

  const isStreakFrozenToday = lastActiveDate !== getLocalDateStr();

  const [learnedIds, setLearnedIds] = useState(() => JSON.parse(localStorage.getItem('dmd_learned') || '[]'));
  const [isPro, setIsPro] = useState(() => localStorage.getItem('dmd_pro') === 'true');
  const [proUntil, setProUntil] = useState(() => localStorage.getItem('dmd_pro_until') || null);

  const [showPaywall, setShowPaywall] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('3m');
  const [emailCopied, setEmailCopied] = useState(false);
  const [checkingPro, setCheckingPro] = useState(false);
  const [proCheckMsg, setProCheckMsg] = useState('');

  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizOptions, setQuizOptions] = useState([]);

  const [selectedArticle, setSelectedArticle] = useState('');
  const [spellingInput, setSpellingInput] = useState('');
  const [spellingResult, setSpellingResult] = useState(null);
  const spellingInputRef = useRef(null);

  const navigateToSection = (sectionId) => {
    setDailyMixItems([]);
    setDailyMixCompleted(false);
    if (sectionId !== 'errors') {
      setActiveErrorTrainItem(null);
    }
    setActiveNav(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDismissOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem('dmd_hide_intro', 'true');
  };

  const touchDailyStreak = () => {
    const today = getLocalDateStr();
    const currentNum = Math.max(Number(streak) || 0, 1);
    const next = advanceStreakOnActivity(currentNum, lastActiveDateRef.current);

    lastActiveDateRef.current = next.lastActiveDate;
    setStreak(next.streak);
    setLastActiveDate(next.lastActiveDate);

    localStorage.setItem('dmd_streak', String(next.streak));
    localStorage.setItem('dmd_last_active', today);

    if (user) {
      supabase
        .from('profiles')
        .update({
          streak: next.streak,
          last_active_date: today,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)
        .then(() => {});
    }
  };

  useEffect(() => {
    async function fetchWords() {
      setLoading(true);
      const pageSize = 1000;
      let from = 0;
      let allRows = [];

      while (true) {
        const { data, error } = await supabase
          .from('vocabulary')
          .select('*')
          .order('id', { ascending: true })
          .range(from, from + pageSize - 1);

        if (error || !data || data.length === 0) break;
        allRows = [...allRows, ...data];
        if (data.length < pageSize) break;
        from += pageSize;
      }

      if (allRows.length > 0) {
        setVocabulary(
          allRows.map((row) => ({
            id: row.id,
            level: row.level,
            category: row.category,
            article: row.article || '',
            word: row.word,
            plural: row.plural || '',
            translation: row.translation,
            example: row.example,
            exampleUa: row.example_ua,
          }))
        );
      }
      setLoading(false);
    }
    fetchWords();
  }, []);

  const syncUserProfile = async (authUser) => {
    if (!authUser) return false;
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', authUser.id).single();

    if (profile) {
      const mergedXp = Math.max(profile.xp || 0, Number(localStorage.getItem('dmd_xp')) || 0);
      const localCoins = localStorage.getItem('dmd_coins') !== null ? Number(localStorage.getItem('dmd_coins')) : mergedXp;
      const mergedCoins = profile.coins !== null && profile.coins !== undefined ? Math.max(profile.coins, localCoins) : mergedXp;

      const localLearned = JSON.parse(localStorage.getItem('dmd_learned') || '[]');
      const dbLearned = Array.isArray(profile.learned_ids) ? profile.learned_ids : [];
      const mergedLearned = Array.from(new Set([...dbLearned, ...localLearned]));
      const proActive = Boolean(profile.is_pro && (!profile.pro_until || new Date(profile.pro_until) > new Date()));

      const baseStreak = Math.max(profile.streak || 1, Number(localStorage.getItem('dmd_streak')) || 1);
      const latestDate = profile.last_active_date || localStorage.getItem('dmd_last_active') || null;
      const resolved = resolveStreakOnLoad(baseStreak, latestDate);

      const resolvedName = profile.full_name || localStorage.getItem('dmd_full_name') || '';
      const resolvedAvatar = profile.avatar_url || localStorage.getItem('dmd_avatar_url') || '';

      const dbCustom = Array.isArray(profile.custom_words) ? profile.custom_words : [];
      const localCustom = JSON.parse(localStorage.getItem('dmd_custom_words') || '[]');
      const customMap = new Map();
      [...dbCustom, ...localCustom].forEach((item) => {
        if (item && item.id) customMap.set(item.id, item);
      });
      const mergedCustom = Array.from(customMap.values());

      const dbPet = profile.pet_data && typeof profile.pet_data === 'object' ? profile.pet_data : {};
      const localPet = JSON.parse(localStorage.getItem('dmd_pet') || '{}');
      const latestDecayAt =
        Date.parse(dbPet.lastDecayAt || 0) >= Date.parse(localPet.lastDecayAt || 0)
          ? (dbPet.lastDecayAt || localPet.lastDecayAt || null)
          : localPet.lastDecayAt;

      const mergedErrorBank = (() => {
        const map = new Map();
        [...(localPet.errorBank || []), ...(dbPet.errorBank || [])].forEach((item) => {
          if (item && item.uid) map.set(item.uid, item);
        });
        return Array.from(map.values());
      })();

      const combinedRawPet = {
        ...DEFAULT_PET,
        ...localPet,
        ...dbPet,
        xp: Math.max(dbPet.xp || 0, localPet.xp || 0),
        feedsCount: Math.max(dbPet.feedsCount || 0, localPet.feedsCount || 0),
        hintsUsed: Math.max(dbPet.hintsUsed || 0, localPet.hintsUsed || 0),
        coinsSpent: Math.max(dbPet.coinsSpent || 0, localPet.coinsSpent || 0),
        spellingDone: Math.max(dbPet.spellingDone || 0, localPet.spellingDone || 0),
        ownedItems: Array.from(new Set([...(dbPet.ownedItems || []), ...(localPet.ownedItems || [])])),
        completedGrammarIds: Array.from(new Set([...(dbPet.completedGrammarIds || []), ...(localPet.completedGrammarIds || [])])),
        errorBank: mergedErrorBank,
        dailyMixDate: dbPet.dailyMixDate || localPet.dailyMixDate || null,
        lastDecayAt: latestDecayAt,
      };

      const decayed = applyCatTimeDecay(combinedRawPet);
      const mergedPet = decayed.pet;

      setXp(mergedXp);
      setCoins(mergedCoins);
      setPet(mergedPet);
      setCustomWords(mergedCustom);
      setCatReaction(buildCatGreeting(mergedPet, decayed.daysMissed, decayed.hungerDropped));
      setStreak(resolved.streak);
      lastActiveDateRef.current = resolved.lastActiveDate;
      setLastActiveDate(resolved.lastActiveDate);
      setLearnedIds(mergedLearned);
      setIsPro(proActive);
      setProUntil(proActive ? (profile.pro_until || null) : null);
      setFullName(resolvedName);
      setAvatarUrl(resolvedAvatar);

      await supabase.from('profiles').update({
        xp: mergedXp,
        coins: mergedCoins,
        pet_data: mergedPet,
        custom_words: mergedCustom,
        streak: resolved.streak,
        last_active_date: resolved.lastActiveDate,
        learned_ids: mergedLearned,
        full_name: resolvedName || null,
        avatar_url: resolvedAvatar || null,
        updated_at: new Date().toISOString()
      }).eq('id', authUser.id);

      return proActive;
    } else {
      const nowIso = new Date().toISOString();
      const initialStreak = Number(localStorage.getItem('dmd_streak')) || 1;
      const initialXp = Number(localStorage.getItem('dmd_xp')) || 0;
      const savedName = localStorage.getItem('dmd_full_name') || '';
      const savedAvatar = localStorage.getItem('dmd_avatar_url') || '';
      const savedCustom = JSON.parse(localStorage.getItem('dmd_custom_words') || '[]');
      const localPet = JSON.parse(localStorage.getItem('dmd_pet') || '{}');
      const freshPet = {
        ...DEFAULT_PET,
        errorBank: Array.isArray(localPet.errorBank) ? localPet.errorBank : [],
        lastDecayDate: getLocalDateStr(),
        lastDecayAt: nowIso,
      };
      setStreak(initialStreak);
      setCoins(initialXp);
      setPet(freshPet);
      setCatReaction(buildCatGreeting(freshPet, 0, 0));
      lastActiveDateRef.current = null;
      setLastActiveDate(null);
      setProUntil(null);

      await supabase.from('profiles').insert({
        id: authUser.id,
        email: authUser.email,
        full_name: savedName || null,
        avatar_url: savedAvatar || null,
        xp: initialXp,
        coins: initialXp,
        pet_data: freshPet,
        custom_words: savedCustom,
        streak: initialStreak,
        last_active_date: null,
        learned_ids: JSON.parse(localStorage.getItem('dmd_learned') || '[]'),
        is_pro: false
      });
      return false;
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) syncUserProfile(currentUser);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (event === 'PASSWORD_RECOVERY') {
        setAuthMode('update_password');
        setAuthError('');
        setAuthMessage('');
        setShowAuthModal(true);
      } else if (currentUser) {
        syncUserProfile(currentUser);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('dmd_xp', xp);
    localStorage.setItem('dmd_coins', coins);
    localStorage.setItem('dmd_pet', JSON.stringify(pet));
    localStorage.setItem('dmd_custom_words', JSON.stringify(customWords));
    localStorage.setItem('dmd_streak', streak);
    if (lastActiveDate) localStorage.setItem('dmd_last_active', lastActiveDate);
    else localStorage.removeItem('dmd_last_active');
    localStorage.setItem('dmd_learned', JSON.stringify(learnedIds));
    localStorage.setItem('dmd_pro', isPro);
    if (proUntil) localStorage.setItem('dmd_pro_until', proUntil);
    else localStorage.removeItem('dmd_pro_until');

    if (user) {
      supabase.from('profiles').update({
        xp,
        coins,
        pet_data: pet,
        custom_words: customWords,
        streak,
        last_active_date: lastActiveDate || null,
        learned_ids: learnedIds,
        updated_at: new Date().toISOString()
      }).eq('id', user.id).then(() => {});
    }
  }, [xp, coins, pet, customWords, streak, lastActiveDate, learnedIds, isPro, proUntil, user]);

  const handleSaveProfileName = async (e) => {
    e.preventDefault();
    const trimmed = nameDraft.trim();
    setSavingProfile(true);
    setFullName(trimmed);
    localStorage.setItem('dmd_full_name', trimmed);
    if (user) {
      await supabase.from('profiles').update({
        full_name: trimmed || null,
        updated_at: new Date().toISOString()
      }).eq('id', user.id);
    }
    setSavingProfile(false);
    setIsEditingName(false);
    setProfileSavedMsg('Ім’я збережено!');
    setTimeout(() => setProfileSavedMsg(''), 2000);
  };

  const handleAvatarFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSavingProfile(true);
    try {
      const compressedDataUrl = await resizeAvatarFile(file);
      setAvatarUrl(compressedDataUrl);
      localStorage.setItem('dmd_avatar_url', compressedDataUrl);
      if (user) {
        await supabase.from('profiles').update({
          avatar_url: compressedDataUrl,
          updated_at: new Date().toISOString()
        }).eq('id', user.id);
      }
      setProfileSavedMsg('Фото оновлено!');
      setTimeout(() => setProfileSavedMsg(''), 2000);
    } finally {
      setSavingProfile(false);
      e.target.value = '';
    }
  };

  const handleRemoveAvatar = async () => {
    setSavingProfile(true);
    setAvatarUrl('');
    localStorage.removeItem('dmd_avatar_url');
    if (user) {
      await supabase.from('profiles').update({
        avatar_url: null,
        updated_at: new Date().toISOString()
      }).eq('id', user.id);
    }
    setSavingProfile(false);
  };

  const handleCheckProStatus = async () => {
    if (!user) return;
    setCheckingPro(true);
    setProCheckMsg('');
    const active = await syncUserProfile(user);
    setCheckingPro(false);
    if (active) {
      setShowPaywall(false);
    } else {
      setProCheckMsg('Оплата ще обробляється банком. Зачекай 10 секунд і натисни ще раз.');
    }
  };

  const speakGerman = (text, article = '') => {
    const cleanWord = (text || '').trim();
    const cleanArticle = (article || '').trim();
    if (!cleanWord) return;

    const rawSpeechText = cleanArticle ? `${cleanArticle} ${cleanWord}` : cleanWord;
    const speechText = normalizeSpeechText(rawSpeechText);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    setIsSpeaking(true);
    const url = `/api/tts?text=${encodeURIComponent(speechText)}&voice=de-DE-KatjaNeural`;
    const audio = new Audio(url);
    audio.preload = 'auto';
    audioRef.current = audio;

    audio.onended = () => setIsSpeaking(false);
    audio.onerror = () => {
      const retryAudio = new Audio(url);
      audioRef.current = retryAudio;
      retryAudio.onended = () => setIsSpeaking(false);
      retryAudio.onerror = () => {
        setIsSpeaking(false);
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(speechText);
          u.lang = 'de-DE';
          u.rate = 0.92;
          window.speechSynthesis.speak(u);
        }
      };
      retryAudio.play().catch(() => setIsSpeaking(false));
    };

    audio.play().catch(() => setIsSpeaking(false));
  };

  const openAuth = (targetMode = 'login') => {
    setAuthMode(targetMode);
    setAuthError('');
    setAuthMessage('');
    setShowAuthModal(true);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthMessage('');
    setAuthLoading(true);

    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email: authEmail.trim(), password: authPassword });
        if (error) setAuthError('Невірна пошта або пароль. Натисни «Забули пароль?», щоб задати новий.');
        else { setShowAuthModal(false); setAuthPassword(''); }
      } else if (authMode === 'register') {
        if (!agreedTerms) { setAuthError('Підтверди згоду з Політикою конфіденційності та Офертою.'); return; }
        if (authPassword.length < 6) { setAuthError('Пароль має містити щонайменше 6 символів.'); return; }
        const { data, error } = await supabase.auth.signUp({
          email: authEmail.trim(), password: authPassword, options: { emailRedirectTo: window.location.origin }
        });
        if (error) setAuthError(error.message || 'Помилка реєстрації.');
        else if (data?.session) { setShowAuthModal(false); setAuthPassword(''); }
        else setAuthMessage(`Лист підтвердження надіслано на ${authEmail}. Перейди за посиланням у листі.`);
      } else if (authMode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(authEmail.trim(), { redirectTo: window.location.origin });
        if (error) setAuthError('Не вдалося надіслати лист. Перевір пошту.');
        else setAuthMessage(`Посилання для відновлення пароля надіслано на ${authEmail}.`);
      } else if (authMode === 'update_password') {
        if (newPassword.length < 6) { setAuthError('Мінімум 6 символів.'); return; }
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) setAuthError('Не вдалося оновити пароль.');
        else { setAuthMessage('Пароль успішно оновлено!'); setNewPassword(''); setTimeout(() => setShowAuthModal(false), 1500); }
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsPro(false);
    setProUntil(null);
    setFullName('');
    setAvatarUrl('');
    localStorage.removeItem('dmd_pro');
    localStorage.removeItem('dmd_pro_until');
    localStorage.removeItem('dmd_full_name');
    localStorage.removeItem('dmd_avatar_url');
  };

  const addXpAndCoins = (points) => {
    setXp((prev) => prev + points);
    setCoins((prev) => prev + points);
    setXpGain(`+${points} XP • +${points} 🪙`);
    setTimeout(() => setXpGain(null), 1700);
  };

  const handleBuyShopItem = (item) => {
    if (item.type === 'accessory') {
      const alreadyOwned = (pet.ownedItems || []).includes(item.id);
      if (alreadyOwned) {
        const nextEq = pet.equippedAccessory === item.id ? null : item.id;
        setPet((prev) => ({ ...prev, equippedAccessory: nextEq }));
        setCatReaction(nextEq ? `Мур-мяу! Як мені личить ${item.name}? 😻` : 'Зняв аксесуар, відпочиваю 🐱');
        return;
      }
      if (coins < item.price) return;
      setCoins((prev) => prev - item.price);
      setPet((prev) => ({
        ...prev,
        xp: (prev.xp || 0) + (item.petXp || 0),
        coinsSpent: (prev.coinsSpent || 0) + item.price,
        ownedItems: [...(prev.ownedItems || []), item.id],
        equippedAccessory: item.id,
      }));
      setCatReaction(`Дякую за обновку «${item.name}»! Одразу приміряв 😻`);
      return;
    }

    if (coins < item.price) return;
    const nowIso = new Date().toISOString();
    const today = getLocalDateStr();
    const newHunger = Math.min(100, (pet.hunger ?? 80) + (item.hunger || 20));
    setCoins((prev) => prev - item.price);
    setPet((prev) => ({
      ...prev,
      hunger: newHunger,
      xp: (prev.xp || 0) + (item.petXp || 15),
      feedsCount: (prev.feedsCount || 0) + 1,
      coinsSpent: (prev.coinsSpent || 0) + item.price,
      lastFedDate: today,
      lastDecayDate: today,
      lastDecayAt: nowIso,
    }));
    setCatReaction(
      item.type === 'toy'
        ? `Муррр! Класна гра з «${item.name}»! Ситість ${newHunger}% 🧶`
        : `Ням-ням! «${item.name}» — смакота! Ситість тепер ${newHunger}% 😻`
    );
  };

  const handleSavePetName = (e) => {
    e.preventDefault();
    const trimmed = petNameDraft.trim();
    if (!trimmed) return;
    setPet((prev) => ({ ...prev, name: trimmed }));
    setIsEditingPetName(false);
    setCatReaction(`Мяу! Відтепер я — ${trimmed}! 🐾`);
  };

  const handleAddCustomWord = (e) => {
    e.preventDefault();
    const w = newCustomWord.trim();
    const tr = newCustomTranslation.trim();
    if (!w || !tr) return;

    const newItem = {
      id: `custom_${Date.now()}`,
      level: 'OWN',
      category: 'custom',
      article: newCustomArticle.trim(),
      word: w,
      plural: '',
      translation: tr,
      example: newCustomExample.trim(),
      exampleUa: '',
    };

    setCustomWords((prev) => [newItem, ...prev]);
    setNewCustomArticle('');
    setNewCustomWord('');
    setNewCustomTranslation('');
    setNewCustomExample('');
  };

  const handleDeleteCustomWord = (id) => {
    setCustomWords((prev) => prev.filter((item) => item.id !== id));
  };

  const handleStartCustomPractice = (targetMode = 'cards') => {
    if (customWords.length === 0) return;
    setDailyMixItems([]);
    setActiveNav('vocabulary');
    setPracticeCustomMode(true);
    setPracticeAllLearnedMode(false);
    setReviewLearnedInModule(false);
    setMistakeOnlyWords(null);
    setSessionResults([]);
    setShowSessionSummary(false);
    setMode(targetMode);
    setCurrentIndex(0);
    setIsFlipped(false);
    setQuizAnswer(null);
  };

  const handleSelectModule = (lvl, cat) => {
    setSelectedLevel(lvl);
    setSelectedCategory(cat);
    setReviewLearnedInModule(false);
    setPracticeAllLearnedMode(false);
    setPracticeCustomMode(false);
    setMistakeOnlyWords(null);
    setSessionResults([]);
    setShowSessionSummary(false);
    setCurrentIndex(0);
    setIsFlipped(false);
    setQuizAnswer(null);
    setSelectedArticle('');
    setSpellingInput('');
    setSpellingResult(null);
    setActiveHint('');
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setShowSessionSummary(false);
    if (nextMode === 'quiz' || nextMode === 'spelling') {
      setSessionResults([]);
    }
  };

  const completedGrammarIds = useMemo(
    () => (Array.isArray(pet.completedGrammarIds) ? pet.completedGrammarIds : []),
    [pet.completedGrammarIds]
  );

  // =========================================================================
  // SMART ERROR BANK («РОБОТА НАД ПОМИЛКАМИ»)
  // =========================================================================
  const errorBank = useMemo(
    () => (Array.isArray(pet.errorBank) ? pet.errorBank : []),
    [pet.errorBank]
  );

  const registerWordMistake = (wordObj, userWrongText = '', mistakeType = 'translation') => {
    if (!wordObj || !wordObj.id) return;
    const uid = `word_${wordObj.id}`;
    setPet((prev) => {
      const list = Array.isArray(prev.errorBank) ? [...prev.errorBank] : [];
      const existingIdx = list.findIndex((x) => x.uid === uid);
      const entry = {
        uid,
        kind: 'word',
        level: wordObj.level || 'A1',
        title: `${wordObj.article ? wordObj.article + ' ' : ''}${wordObj.word}`,
        subtitle: wordObj.translation,
        wordObj,
        lastWrong: userWrongText,
        mistakeType,
        mistakesCount: existingIdx >= 0 ? (list[existingIdx].mistakesCount || 1) + 1 : 1,
        updatedAt: new Date().toISOString(),
      };
      if (existingIdx >= 0) list.splice(existingIdx, 1);
      return { ...prev, errorBank: [entry, ...list] };
    });
  };

  const registerGrammarMistake = (exerciseObj, lessonTitle = 'Граматика', userWrongText = '', levelOverride = null) => {
    if (!exerciseObj || !exerciseObj.prompt) return;
    const uid = `gram_${exerciseObj.prompt.slice(0, 48)}`;
    setPet((prev) => {
      const list = Array.isArray(prev.errorBank) ? [...prev.errorBank] : [];
      const existingIdx = list.findIndex((x) => x.uid === uid);
      const entry = {
        uid,
        kind: 'grammar',
        level: levelOverride || grammarLevel || 'A1',
        title: exerciseObj.prompt,
        subtitle: exerciseObj.answer,
        lessonTitle,
        exercise: { ...exerciseObj, isRemedial: false },
        lastWrong: userWrongText,
        mistakesCount: existingIdx >= 0 ? (list[existingIdx].mistakesCount || 1) + 1 : 1,
        updatedAt: new Date().toISOString(),
      };
      if (existingIdx >= 0) list.splice(existingIdx, 1);
      return { ...prev, errorBank: [entry, ...list] };
    });
  };

  const resolveErrorFromBank = (uid) => {
    setPet((prev) => ({
      ...prev,
      errorBank: (prev.errorBank || []).filter((item) => item.uid !== uid),
    }));
  };

  const handleStartErrorItemPractice = (item) => {
    if (!isPro) {
      setProCheckMsg('');
      setShowPaywall(true);
      return;
    }
    if (!item) {
      setActiveErrorTrainItem(null);
      return;
    }
    setActiveErrorTrainItem(item);
    setErrorTrainAnswer(null);
    setErrorTrainBuiltTokens([]);
    setErrorTrainFillInput('');

    if (item.kind === 'word' && item.wordObj) {
      const others = vocabulary
        .filter((w) => w.id !== item.wordObj.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      setErrorTrainOptions([...others, item.wordObj].sort(() => 0.5 - Math.random()));
    }
  };

  const handleCheckErrorTrain = (directChoice = null) => {
    if (!activeErrorTrainItem || errorTrainAnswer) return;

    if (activeErrorTrainItem.kind === 'word') {
      if (!directChoice) return;
      const isCorrect = directChoice.id === activeErrorTrainItem.wordObj.id;
      setErrorTrainAnswer({ isCorrect, userAnswer: directChoice.translation });
      if (isCorrect) {
        touchDailyStreak();
        addXpAndCoins(15);
        speakGerman(activeErrorTrainItem.wordObj.word, activeErrorTrainItem.wordObj.article);
        resolveErrorFromBank(activeErrorTrainItem.uid);
        setCatReaction('Помилку виправлено і прибрано з банку! +15 🪙 😻');
      }
      return;
    }

    if (activeErrorTrainItem.kind === 'grammar') {
      const ex = activeErrorTrainItem.exercise;
      let userAns = '';
      if (ex.type === 'choice') userAns = directChoice || '';
      else if (ex.type === 'builder') userAns = errorTrainBuiltTokens.map((t) => t.text).join(' ').trim();
      else userAns = errorTrainFillInput.trim();

      if (!userAns) return;
      const norm = (s) => s.replace(/\s+/g, ' ').trim();
      const isCorrect =
        ex.type === 'fill'
          ? norm(userAns).toLowerCase() === norm(ex.answer).toLowerCase()
          : norm(userAns) === norm(ex.answer);

      setErrorTrainAnswer({ isCorrect, userAnswer: userAns });
      if (isCorrect) {
        touchDailyStreak();
        addXpAndCoins(15);
        speakGerman(ex.answer);
        resolveErrorFromBank(activeErrorTrainItem.uid);
        setCatReaction('Граматичну помилку закрито! +15 🪙 🧩');
      }
    }
  };

  const levelGrammarLessons = useMemo(
    () => GRAMMAR_LESSONS.filter((l) => l.level === grammarLevel).sort((a, b) => a.order - b.order),
    [grammarLevel]
  );

  const handleOpenGrammarLesson = (lesson) => {
    if (!lesson.isFree && !isPro) {
      setProCheckMsg('');
      setShowPaywall(true);
      return;
    }
    setActiveGrammarLesson(lesson);
    setGrammarQueue(Array.isArray(lesson.exercises) ? [...lesson.exercises] : []);
    setGrammarRemedialTopics([]);
    setOpenGrammarAccordions({});
    setShowFullRuleBox(false);
    setGrammarStep('rule');
    setGrammarExIndex(0);
    setGrammarAnswerInput('');
    setGrammarBuiltTokens([]);
    setGrammarChecked(null);
    setGrammarCorrectCount(0);
  };

  const currentGrammarExercise = grammarQueue[grammarExIndex] || null;

  const shuffledBuilderTokens = useMemo(() => {
    if (!currentGrammarExercise || currentGrammarExercise.type !== 'builder') return [];
    return currentGrammarExercise.tokens.map((text, idx) => ({ id: `${grammarExIndex}_${idx}`, text }));
  }, [currentGrammarExercise, grammarExIndex]);

  const handleCheckGrammarExercise = (directChoiceValue = null) => {
    if (!currentGrammarExercise || grammarChecked) return;

    let userAnswer = '';
    if (currentGrammarExercise.type === 'choice') {
      userAnswer = directChoiceValue || '';
    } else if (currentGrammarExercise.type === 'builder') {
      userAnswer = grammarBuiltTokens.map((t) => t.text).join(' ').trim();
    } else {
      userAnswer = grammarAnswerInput.trim();
    }

    if (!userAnswer) return;

    const normalizeAns = (str) => str.replace(/\s+/g, ' ').trim();
    const isCorrect =
      currentGrammarExercise.type === 'fill'
        ? normalizeAns(userAnswer).toLowerCase() === normalizeAns(currentGrammarExercise.answer).toLowerCase()
        : normalizeAns(userAnswer) === normalizeAns(currentGrammarExercise.answer);

    setGrammarChecked({ isCorrect, userAnswer });

    if (isCorrect) {
      setGrammarCorrectCount((prev) => prev + 1);
      touchDailyStreak();
      addXpAndCoins(10);
      setCatReaction('Richtig! +10 монет за граматику 🧩');
      speakGerman(currentGrammarExercise.answer);
    } else {
      registerGrammarMistake(
        currentGrammarExercise,
        activeGrammarLesson?.title || 'Граматика',
        userAnswer,
        activeGrammarLesson?.level || grammarLevel
      );

      if (currentGrammarExercise.sourceLessonId && !currentGrammarExercise.isRemedial) {
        const sourceLesson = GRAMMAR_LESSONS.find((l) => l.id === currentGrammarExercise.sourceLessonId);
        if (sourceLesson && Array.isArray(sourceLesson.exercises)) {
          const topicLabel = currentGrammarExercise.topicTag || sourceLesson.title;
          const extraTasks = sourceLesson.exercises.slice(0, 2).map((ex) => ({
            ...ex,
            isRemedial: true,
            topicTag: topicLabel,
            prompt: `🔄 Закріплення (${topicLabel}): ${ex.prompt}`,
          }));
          setGrammarQueue((prev) => [...prev, ...extraTasks]);
          setGrammarRemedialTopics((prev) => Array.from(new Set([...prev, topicLabel])));
          setCatReaction(`Помилка в темі «${topicLabel}» — я додав 2 вправи на закріплення в кінець тесту! 🐾`);
          return;
        }
      }
      setCatReaction('Майже! Подивись пояснення нижче — воно все розставить на місця 🐱');
    }
  };

  const handleNextGrammarExercise = () => {
    if (!activeGrammarLesson) return;
    const total = grammarQueue.length;
    if (grammarExIndex + 1 < total) {
      setGrammarExIndex((prev) => prev + 1);
      setGrammarAnswerInput('');
      setGrammarBuiltTokens([]);
      setGrammarChecked(null);
    } else {
      const accuracy = Math.round((grammarCorrectCount / Math.max(total, 1)) * 100);
      const alreadyDone = completedGrammarIds.includes(activeGrammarLesson.id);
      const bonus = activeGrammarLesson.isFinalExam ? 75 : 35;
      if (accuracy >= 70 && !alreadyDone) {
        setPet((prev) => ({
          ...prev,
          completedGrammarIds: [...(prev.completedGrammarIds || []), activeGrammarLesson.id],
        }));
        addXpAndCoins(bonus);
        setCatReaction(`Урок «${activeGrammarLesson.title}» засвоєно! +${bonus} бонусних монет 🏆`);
      }
      setGrammarStep('done');
    }
  };

  const handleInsertGrammarUmlaut = (char) => {
    if (grammarChecked) return;
    const input = grammarInputRef.current;
    if (!input) {
      setGrammarAnswerInput((prev) => prev + char);
      return;
    }
    const start = input.selectionStart ?? grammarAnswerInput.length;
    const end = input.selectionEnd ?? grammarAnswerInput.length;
    const updated = grammarAnswerInput.slice(0, start) + char + grammarAnswerInput.slice(end);
    setGrammarAnswerInput(updated);
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start + char.length, start + char.length);
    });
  };

  const isDailyMixDoneToday = pet.dailyMixDate === getLocalDateStr();

  const handleStartDailyMix = () => {
    const pool = isPro ? vocabulary : vocabulary.filter((w) => w.level === 'A1');
    const sourceWords = pool.length >= 4 ? pool : vocabulary;

    const unlearnedPool = sourceWords.filter((w) => !learnedIds.includes(w.id));
    const learnedPool = sourceWords.filter((w) => learnedIds.includes(w.id));

    const reviewCandidates = [...learnedPool, ...unlearnedPool].sort(() => 0.5 - Math.random()).slice(0, 3);
    const reviewSteps = reviewCandidates.map((targetWord, idx) => {
      const distractors = sourceWords
        .filter((w) => w.id !== targetWord.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      return {
        id: `dm_rev_${idx}_${targetWord.id}`,
        kind: 'review_quiz',
        badge: 'Повторення слова',
        wordObj: targetWord,
        options: [...distractors, targetWord].sort(() => 0.5 - Math.random()),
      };
    });

    const usedIds = new Set(reviewCandidates.map((w) => w.id));
    const newCandidates = [...unlearnedPool, ...sourceWords]
      .filter((w) => !usedIds.has(w.id))
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);

    const newCardSteps = newCandidates.map((wordObj, idx) => ({
      id: `dm_new_${idx}_${wordObj.id}`,
      kind: 'new_card',
      badge: 'Нове слово',
      wordObj,
    }));

    const availableLessons = GRAMMAR_LESSONS.filter(
      (l) => !l.isFinalExam && (completedGrammarIds.includes(l.id) || l.isFree || isPro)
    );
    const lessonPool = availableLessons.length > 0 ? availableLessons : GRAMMAR_LESSONS.filter((l) => !l.isFinalExam);

    const allEx = [];
    lessonPool.forEach((l) => {
      (l.exercises || []).forEach((ex, exIdx) => {
        allEx.push({ ...ex, lessonTitle: l.title, lessonLevel: l.level, exKey: `${l.id}_${exIdx}` });
      });
    });

    const pickedEx = allEx.sort(() => 0.5 - Math.random()).slice(0, 2);
    const grammarSteps = pickedEx.map((ex, idx) => ({
      id: `dm_gram_${idx}_${ex.exKey}`,
      kind: 'grammar',
      badge: `Граматика • ${ex.lessonTitle}`,
      exercise: ex,
    }));

    const combined = [...reviewSteps, ...newCardSteps, ...grammarSteps];
    setDailyMixItems(combined);
    setDailyMixIndex(0);
    setDailyMixFlipped(false);
    setDailyMixAnswer(null);
    setDailyMixBuiltTokens([]);
    setDailyMixFillInput('');
    setDailyMixCompleted(false);
  };

  const currentDailyMixStep = dailyMixItems[dailyMixIndex] || null;

  const handleCheckDailyMixAnswer = (directChoice = null) => {
    if (!currentDailyMixStep || dailyMixAnswer) return;

    if (currentDailyMixStep.kind === 'review_quiz') {
      if (!directChoice) return;
      const isCorrect = directChoice.id === currentDailyMixStep.wordObj.id;
      setDailyMixAnswer({ isCorrect, userAnswer: directChoice.translation });
      if (isCorrect) {
        touchDailyStreak();
        addXpAndCoins(10);
        speakGerman(currentDailyMixStep.wordObj.word);
      } else {
        registerWordMistake(currentDailyMixStep.wordObj, directChoice.translation, 'translation');
      }
      return;
    }

    if (currentDailyMixStep.kind === 'grammar') {
      const ex = currentDailyMixStep.exercise;
      let userAns = '';
      if (ex.type === 'choice') userAns = directChoice || '';
      else if (ex.type === 'builder') userAns = dailyMixBuiltTokens.map((t) => t.text).join(' ').trim();
      else userAns = dailyMixFillInput.trim();

      if (!userAns) return;
      const norm = (s) => s.replace(/\s+/g, ' ').trim();
      const isCorrect =
        ex.type === 'fill'
          ? norm(userAns).toLowerCase() === norm(ex.answer).toLowerCase()
          : norm(userAns) === norm(ex.answer);

      setDailyMixAnswer({ isCorrect, userAnswer: userAns });
      if (isCorrect) {
        touchDailyStreak();
        addXpAndCoins(10);
        speakGerman(ex.answer);
      } else {
        registerGrammarMistake(ex, currentDailyMixStep.badge, userAns, ex.lessonLevel || 'A1');
      }
    }
  };

  const handleNextDailyMixStep = () => {
    if (!currentDailyMixStep) return;

    if (currentDailyMixStep.kind === 'new_card') {
      touchDailyStreak();
      if (!learnedIds.includes(currentDailyMixStep.wordObj.id)) {
        setLearnedIds((prev) => [...prev, currentDailyMixStep.wordObj.id]);
      }
      addXpAndCoins(10);
    }

    if (dailyMixIndex + 1 < dailyMixItems.length) {
      setDailyMixIndex((prev) => prev + 1);
      setDailyMixFlipped(false);
      setDailyMixAnswer(null);
      setDailyMixBuiltTokens([]);
      setDailyMixFillInput('');
    } else {
      const today = getLocalDateStr();
      setPet((prev) => ({ ...prev, dailyMixDate: today }));
      touchDailyStreak();
      addXpAndCoins(30);
      setCatReaction('Мікс дня виконано! +30 бонусних монет і серія збережена 🔥');
      setDailyMixCompleted(true);
    }
  };

  const learnedWordsList = useMemo(
    () => vocabulary.filter((word) => learnedIds.includes(word.id)),
    [vocabulary, learnedIds]
  );

  const allCategoryWords = useMemo(() => {
    const list = vocabulary.filter((item) => item.level === selectedLevel && item.category === selectedCategory);
    return list.length > 0 ? list : vocabulary;
  }, [vocabulary, selectedLevel, selectedCategory]);

  const availableModuleWords = useMemo(() => {
    return isPro ? allCategoryWords : allCategoryWords.slice(0, FREE_WORDS_LIMIT);
  }, [allCategoryWords, isPro]);

  const unlearnedCategoryWords = useMemo(
    () => availableModuleWords.filter((item) => !learnedIds.includes(item.id)),
    [availableModuleWords, learnedIds]
  );

  const learnedCategoryWords = useMemo(
    () => availableModuleWords.filter((item) => learnedIds.includes(item.id)),
    [availableModuleWords, learnedIds]
  );

  const filteredWords = useMemo(() => {
    if (mistakeOnlyWords && mistakeOnlyWords.length > 0) return mistakeOnlyWords;
    if (practiceCustomMode) return customWords;
    if (practiceAllLearnedMode) {
      if (practiceLevelFilter === 'ALL') return learnedWordsList;
      const byLvl = learnedWordsList.filter((w) => w.level === practiceLevelFilter);
      return byLvl.length > 0 ? byLvl : learnedWordsList;
    }
    if (reviewLearnedInModule) return learnedCategoryWords;
    return unlearnedCategoryWords;
  }, [mistakeOnlyWords, practiceCustomMode, customWords, practiceAllLearnedMode, practiceLevelFilter, learnedWordsList, reviewLearnedInModule, learnedCategoryWords, unlearnedCategoryWords]);

  useEffect(() => {
    if (currentIndex >= filteredWords.length) {
      setCurrentIndex(0);
    }
  }, [currentIndex, filteredWords.length]);

  const goToNextWord = () => {
    if (filteredWords.length === 0) return;
    const nextIndex = currentIndex + 1;

    if ((mode === 'quiz' || mode === 'spelling') && nextIndex >= filteredWords.length && sessionResults.length > 0) {
      setShowSessionSummary(true);
      return;
    }

    if (
      !isPro &&
      !reviewLearnedInModule &&
      !practiceAllLearnedMode &&
      !practiceCustomMode &&
      !mistakeOnlyWords &&
      nextIndex >= filteredWords.length &&
      allCategoryWords.length > availableModuleWords.length
    ) {
      setShowPaywall(true);
      return;
    }
    setIsFlipped(false);
    setSelectedArticle('');
    setSpellingInput('');
    setSpellingResult(null);
    setActiveHint('');
    setCurrentIndex(nextIndex % filteredWords.length);
  };

  const currentWord = filteredWords[currentIndex] || null;
  const isCurrentLearned = currentWord ? learnedIds.includes(currentWord.id) : false;

  useEffect(() => {
    if (!currentWord) return;
    const pool = practiceCustomMode && customWords.length >= 4 ? customWords : vocabulary;
    const others = pool.filter((w) => w.id !== currentWord.id).sort(() => 0.5 - Math.random()).slice(0, 3);
    setQuizOptions([...others, currentWord].sort(() => 0.5 - Math.random()));
    setQuizAnswer(null);
    setSelectedArticle('');
    setSpellingInput('');
    setSpellingResult(null);
    setActiveHint('');
  }, [currentWord, mode, vocabulary, practiceCustomMode, customWords]);

  const todayStr = getLocalDateStr();
  const hintsUsedToday = pet.hintsDate === todayStr ? (pet.hintsTodayCount || 0) : 0;
  const hasFreeHintToday = (pet.hunger ?? 80) >= 70 && hintsUsedToday === 0;
  const paidHintsCountToday = (pet.hunger ?? 80) >= 70 ? Math.max(0, hintsUsedToday - 1) : hintsUsedToday;
  const hintCost = hasFreeHintToday ? 0 : (paidHintsCountToday + 1) * 20;

  const handleRequestCatHint = () => {
    if (!currentWord || activeHint) return;
    if (hintCost > 0 && coins < hintCost) {
      setCatReaction(`Мяу... Ця підказка коштує ${hintCost} монет (ціна зростає на +20 щоразу). Спробуй згадати сам! 🪙`);
      return;
    }
    if (hintCost > 0) {
      setCoins((prev) => prev - hintCost);
    }
    const hintText = buildCatHint(currentWord, mode);
    setActiveHint(hintText);
    const nextTodayCount = hintsUsedToday + 1;
    const nextHintPrice = nextTodayCount * 20;
    setPet((prev) => ({
      ...prev,
      hintsUsed: (prev.hintsUsed || 0) + 1,
      coinsSpent: (prev.coinsSpent || 0) + hintCost,
      freeHintDate: hintCost === 0 ? todayStr : prev.freeHintDate,
      hintsDate: todayStr,
      hintsTodayCount: nextTodayCount,
    }));
    setCatReaction(`Лови підказку! ${hintText} (Наступна підказка сьогодні: ${nextHintPrice} 🪙)`);
  };

  const isTestActiveNow = Boolean(
    currentWord &&
    ((mode === 'quiz' && !quizAnswer) || (mode === 'spelling' && !spellingResult))
  );

  const handleSendAiQuestion = async (rawQuestion) => {
    const question = (rawQuestion ?? aiInput).trim();
    if (!question || aiLoading) return;

    if (!isPro && aiUsageToday >= FREE_DAILY_AI_LIMIT) {
      setAiMessages((prev) => [
        ...prev,
        { role: 'user', text: question },
        {
          role: 'assistant',
          text: `На сьогодні ліміт безкоштовних запитань (${FREE_DAILY_AI_LIMIT}/день) вичерпано. Оформи PRO-абонемент для безлімітного спілкування або повертайся завтра!`
        }
      ]);
      setAiInput('');
      return;
    }

    const updatedHistory = [...aiMessages, { role: 'user', text: question }];
    setAiMessages(updatedHistory);
    setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory,
          context: {
            mode,
            isTestActive: isTestActiveNow,
            forbiddenWord: isTestActiveNow && currentWord ? `${currentWord.article ? currentWord.article + ' ' : ''}${currentWord.word}` : '',
            forbiddenTranslation: isTestActiveNow && currentWord ? currentWord.translation : '',
            level: selectedLevel,
            category: selectedCategory,
            petName: pet.name,
            isPro,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setAiMessages((prev) => [
          ...prev,
          { role: 'assistant', text: data?.error || 'Помічник тимчасово недоступний. Спробуй через хвилину.' }
        ]);
      } else {
        setAiMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
        const nextCount = aiUsageToday + 1;
        setAiUsageToday(nextCount);
        localStorage.setItem('dmd_ai_usage', JSON.stringify({ date: todayStr, count: nextCount }));
      }
    } catch {
      setAiMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Помилка з’єднання. Перевір інтернет і спробуй ще раз.' }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const getArticleColor = (article) => {
    if (article === 'der') return 'text-blue-700 bg-blue-50 border-blue-200';
    if (article === 'die') return 'text-rose-700 bg-rose-50 border-rose-200';
    if (article === 'das') return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    return 'text-stone-600 bg-stone-100 border-stone-200';
  };

  const getArticleSelectStyle = (art, isSelected) => {
    if (!isSelected) return 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-400';
    if (art === 'der') return 'bg-blue-600 border-blue-600 text-white shadow-xs';
    if (art === 'die') return 'bg-rose-600 border-rose-600 text-white shadow-xs';
    return 'bg-emerald-600 border-emerald-600 text-white shadow-xs';
  };

  const handleMarkLearned = () => {
    if (!currentWord) return;
    touchDailyStreak();
    if (!practiceCustomMode && !isCurrentLearned) {
      setLearnedIds((prev) => (prev.includes(currentWord.id) ? prev : [...prev, currentWord.id]));
      addXpAndCoins(15);
      setCatReaction(`Super! +15 монет у скарбничку! (${pet.name} муркоче 😻)`);
    } else {
      addXpAndCoins(5);
      setCatReaction('Закріпили! +5 монет за повторення 🐾');
    }
    setIsFlipped(false);
    setCurrentIndex((prev) => {
      const nextLen = practiceCustomMode || practiceAllLearnedMode || mistakeOnlyWords
        ? filteredWords.length
        : reviewLearnedInModule
          ? learnedCategoryWords.length
          : Math.max(unlearnedCategoryWords.length - (isCurrentLearned ? 0 : 1), 0);
      if (nextLen <= 0) return 0;
      return (prev + 1) % nextLen;
    });
  };

  const recordSessionAttempt = (wordObj, isCorrect, userAnswerText, reason = 'translation') => {
    setSessionResults((prev) => {
      const filtered = prev.filter((item) => item.wordObj.id !== wordObj.id);
      return [...filtered, { wordObj, isCorrect, userAnswerText, reason }];
    });
  };

  const handleQuizChoice = (option) => {
    if (quizAnswer || !currentWord) return;
    setQuizAnswer(option.id);
    const isOk = option.id === currentWord.id;
    recordSessionAttempt(currentWord, isOk, option.translation, 'translation');

    if (isOk) {
      touchDailyStreak();
      addXpAndCoins(20);
      setCatReaction('Genau richtig! +20 монет — можемо купити смаколик 🥨');
      if (!practiceCustomMode && !learnedIds.includes(currentWord.id)) {
        setLearnedIds((prev) => [...prev, currentWord.id]);
      }
      speakGerman(currentWord.word);
    } else {
      registerWordMistake(currentWord, option.translation, 'translation');
      setCatReaction('Мяу, нічого страшного! Запам’ятай правильний варіант 🐱');
    }
  };

  const handleInsertUmlaut = (char) => {
    if (spellingResult) return;
    const input = spellingInputRef.current;
    if (!input) {
      setSpellingInput((prev) => prev + char);
      return;
    }
    const start = input.selectionStart ?? spellingInput.length;
    const end = input.selectionEnd ?? spellingInput.length;
    const updated = spellingInput.slice(0, start) + char + spellingInput.slice(end);
    setSpellingInput(updated);
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start + char.length, start + char.length);
    });
  };

  const handleSpellingSubmit = (e) => {
    e.preventDefault();
    if (!currentWord || spellingResult) return;

    const needsArticle = ARTICLES.includes((currentWord.article || '').toLowerCase());
    if (needsArticle && !selectedArticle) return;
    if (!spellingInput.trim()) return;

    const expectedArticle = (currentWord.article || '').trim().toLowerCase();
    const expectedWord = (currentWord.word || '').trim();
    const typedWord = spellingInput.trim();

    const articleOk = !needsArticle || selectedArticle.toLowerCase() === expectedArticle;
    const wordOk = typedWord === expectedWord;
    const allOk = articleOk && wordOk;

    setSpellingResult({ articleOk, wordOk, allOk });
    speakGerman(currentWord.word, currentWord.article);

    const typedFull = `${needsArticle ? selectedArticle + ' ' : ''}${typedWord}`;
    const reason = !articleOk ? 'article' : !wordOk ? 'spelling' : 'ok';
    recordSessionAttempt(currentWord, allOk, typedFull, reason);

    if (allOk) {
      touchDailyStreak();
      addXpAndCoins(25);
      setPet((prev) => ({ ...prev, spellingDone: (prev.spellingDone || 0) + 1 }));
      setCatReaction('Perfekt! Бездоганний правопис! +25 монет 😻');
      if (!practiceCustomMode && !learnedIds.includes(currentWord.id)) {
        setLearnedIds((prev) => [...prev, currentWord.id]);
      }
    } else {
      registerWordMistake(currentWord, typedFull, reason);
      setCatReaction('Майже! Зверни увагу на артикль і велику літеру 🐾');
    }
  };

  const handlePracticeMistakesOnly = () => {
    const wrongWords = sessionResults.filter((r) => !r.isCorrect).map((r) => r.wordObj);
    if (wrongWords.length === 0) return;
    setMistakeOnlyWords(wrongWords);
    setSessionResults([]);
    setShowSessionSummary(false);
    setCurrentIndex(0);
    setQuizAnswer(null);
    setSelectedArticle('');
    setSpellingInput('');
    setSpellingResult(null);
  };

  const getRank = () => {
    if (xp < 100) return 'Початківець (Anfänger)';
    if (xp < 300) return 'Знавець лексики (Wortkenner)';
    if (xp < 600) return 'Майстер німецької (Sprachprofi)';
    return 'Легенда deutsch mit Dmytro';
  };

  const catStageInfo = useMemo(() => getCatStageInfo(pet.xp || 0), [pet.xp]);
  const equippedAccessoryObj = useMemo(
    () => SHOP_ITEMS.find((item) => item.id === pet.equippedAccessory) || null,
    [pet.equippedAccessory]
  );

  const ownedAccessoriesCount = useMemo(
    () => (pet.ownedItems || []).filter((id) => id.startsWith('acc_')).length,
    [pet.ownedItems]
  );

  const achievementStats = useMemo(() => ({
    xp: xp || 0,
    coins: coins || 0,
    learnedCount: learnedIds.length,
    grammarCompletedCount: completedGrammarIds.length,
    streakDays: streak || 0,
    isPro: Boolean(isPro),
    hasLevelA2: learnedWordsList.some((word) => word.level === 'A2'),
    hasLevelB1OrB2: learnedWordsList.some((word) => word.level === 'B1' || word.level === 'B2'),
    feedsCount: pet.feedsCount || 0,
    catHunger: pet.hunger ?? 80,
    catLevel: catStageInfo.current.level,
    accessoriesCount: ownedAccessoriesCount,
    coinsSpent: pet.coinsSpent || 0,
    hintsUsed: pet.hintsUsed || 0,
    spellingDone: pet.spellingDone || 0,
    customWordsCount: customWords.length,
  }), [xp, coins, learnedIds.length, completedGrammarIds.length, streak, isPro, learnedWordsList, pet, catStageInfo.current.level, ownedAccessoriesCount, customWords.length]);

  const userAchievements = useMemo(() => {
    return ACHIEVEMENTS.map((ach) => {
      const unlocked = Boolean(ach.check(achievementStats));
      const prog = ach.getProgress ? ach.getProgress(achievementStats) : { current: unlocked ? 1 : 0, target: 1 };
      return {
        ...ach,
        unlocked,
        current: prog.current,
        target: prog.target,
        percent: Math.min(100, Math.round((prog.current / Math.max(prog.target, 1)) * 100)),
      };
    });
  }, [achievementStats]);

  const unlockedCount = useMemo(
    () => userAchievements.filter((item) => item.unlocked).length,
    [userAchievements]
  );

  const nextAchievement = useMemo(
    () => userAchievements.find((item) => !item.unlocked) || null,
    [userAchievements]
  );

  const filteredAchievements = useMemo(() => {
    if (achFilter === 'unlocked') return userAchievements.filter((a) => a.unlocked);
    if (achFilter === 'locked') return userAchievements.filter((a) => !a.unlocked);
    return userAchievements;
  }, [userAchievements, achFilter]);

  const levelProgressSummary = useMemo(() => {
    return LEVELS.map((lvl) => {
      const totalInLevel = vocabulary.filter((w) => w.level === lvl).length;
      const learnedInLevel = learnedWordsList.filter((w) => w.level === lvl).length;
      const wordsPercent = totalInLevel > 0 ? Math.min(100, Math.round((learnedInLevel / totalInLevel) * 100)) : 0;

      const totalGrammarInLevel = GRAMMAR_LESSONS.filter((g) => g.level === lvl).length;
      const doneGrammarInLevel = GRAMMAR_LESSONS.filter((g) => g.level === lvl && completedGrammarIds.includes(g.id)).length;
      const grammarPercent = totalGrammarInLevel > 0 ? Math.min(100, Math.round((doneGrammarInLevel / totalGrammarInLevel) * 100)) : 0;

      return {
        level: lvl,
        learned: learnedInLevel,
        total: totalInLevel,
        percent: wordsPercent,
        doneGrammar: doneGrammarInLevel,
        totalGrammar: totalGrammarInLevel,
        grammarPercent,
      };
    });
  }, [vocabulary, learnedWordsList, completedGrammarIds]);

  const filteredDictionaryWords = useMemo(() => {
    const query = dictSearch.trim().toLowerCase();
    return learnedWordsList.filter((w) => {
      const matchesLevel = dictLevelFilter === 'ALL' || w.level === dictLevelFilter;
      if (!matchesLevel) return false;
      if (!query) return true;
      return (
        (w.word || '').toLowerCase().includes(query) ||
        (w.translation || '').toLowerCase().includes(query) ||
        (w.article || '').toLowerCase().includes(query)
      );
    });
  }, [learnedWordsList, dictSearch, dictLevelFilter]);

  const handleStartLearnedQuizFromProfile = () => {
    if (learnedWordsList.length === 0) return;
    setDailyMixItems([]);
    setActiveNav('vocabulary');
    setPracticeLevelFilter(dictLevelFilter);
    setPracticeAllLearnedMode(true);
    setPracticeCustomMode(false);
    setReviewLearnedInModule(false);
    setMistakeOnlyWords(null);
    setSessionResults([]);
    setShowSessionSummary(false);
    setMode('quiz');
    setCurrentIndex(0);
    setIsFlipped(false);
    setQuizAnswer(null);
  };

  const displayUserName = fullName.trim() || (user?.email ? user.email.split('@')[0] : 'Учень');
  const userInitial = displayUserName.charAt(0).toUpperCase();

  const shareText = `🇩🇪 Мій прогрес у deutsch mit Dmytro:\n✨ ${xp} XP балів • 🪙 ${coins} монет\n📚 Вивчено слів: ${learnedIds.length} • 🧩 Тем граматики: ${completedGrammarIds.length}\n🔥 Серія: ${streak} дн.\n🐱 Кіт ${pet.name}: ${catStageInfo.current.title}`;

  const handleCopyShare = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPayEmail = () => {
    if (!user?.email) return;
    navigator.clipboard.writeText(user.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const currentPlanObj = PLANS.find((p) => p.id === selectedPlan) || PLANS[1];
  const hasMoreWordsInPro = !isPro && !practiceAllLearnedMode && !practiceCustomMode && !mistakeOnlyWords && allCategoryWords.length > availableModuleWords.length;
  const currentNeedsArticle = currentWord ? ARTICLES.includes((currentWord.article || '').toLowerCase()) : false;
  const activeLevelTheme = LEVEL_STYLES[selectedLevel] || LEVEL_STYLES.A1;

  const sessionCorrectCount = sessionResults.filter((r) => r.isCorrect).length;
  const sessionWrongList = sessionResults.filter((r) => !r.isCorrect);
  const sessionAccuracy = sessionResults.length > 0 ? Math.round((sessionCorrectCount / sessionResults.length) * 100) : 0;

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Кабінет', icon: Home },
    { id: 'vocabulary', label: 'Лексика', icon: BookOpen, badge: `${learnedIds.length}` },
    { id: 'grammar', label: 'Граматика', icon: Puzzle, badge: `${completedGrammarIds.length}/${GRAMMAR_LESSONS.length}` },
    { id: 'errors', label: 'Помилки', icon: AlertTriangle, errorCount: errorBank.length },
    { id: 'pet', label: 'Кіт і Крамничка', icon: ShoppingBag, emoji: catStageInfo.current.emoji },
    { id: 'dictionary', label: 'Словник', icon: Library, badge: `${learnedWordsList.length + customWords.length}` },
    { id: 'achievements', label: 'Досягнення', icon: Award, badge: `${unlockedCount}/${userAchievements.length}` },
  ];

  const activeNavObj = NAV_ITEMS.find((n) => n.id === activeNav) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-stone-900 font-sans flex flex-col">
      {/* ВЕРХНЯ ПРЕМІАЛЬНА ПАНЕЛЬ (Deep Forest Emerald #0F2922) */}
      <header className="bg-[#0F2922] text-white border-b border-emerald-950/80 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateToSection('dashboard')}
            className="flex items-center gap-3 shrink-0 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 flex items-center justify-center text-stone-950 font-black text-sm shadow-md group-hover:scale-105 transition">
              DE
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-lg leading-tight tracking-tight text-white">
                deutsch mit <span className="text-amber-400">Dmytro</span>
              </h1>
              <p className="text-[11px] text-emerald-200/70 hidden sm:block">Інтерактивна академія • A1–B2</p>
            </div>
          </button>

          {/* Десктоп-навігація у шапці */}
          <nav className="hidden xl:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToSection(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-amber-400 text-stone-950 shadow-xs'
                      : 'text-emerald-100/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.emoji ? <span>{item.emoji}</span> : <Icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                  {item.errorCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-black bg-rose-600 text-white">
                      {item.errorCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Статус-бар справа */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {!showOnboarding && (
              <button
                type="button"
                onClick={() => setShowOnboarding(true)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 transition"
                title="Як працює академія?"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => navigateToSection('pet')}
              className="relative flex items-center gap-1.5 bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border border-amber-400/30 transition"
              title="Монети для кота та крамнички"
            >
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              <span>{coins}</span>
              {xpGain && (
                <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-emerald-500 text-stone-950 text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md whitespace-nowrap z-40">
                  {xpGain}
                </span>
              )}
            </button>

            <div className="hidden md:flex items-center gap-1.5 bg-white/10 text-emerald-100 px-3 py-1.5 rounded-full text-xs font-bold border border-white/10">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span>{xp} XP</span>
            </div>

            <div
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border transition ${
                isStreakFrozenToday
                  ? 'bg-sky-500/20 text-sky-200 border-sky-400/30'
                  : 'bg-orange-500/20 text-orange-300 border-orange-400/30'
              }`}
              title={
                isStreakFrozenToday
                  ? 'Серія на паузі до першого виконаного завдання сьогодні'
                  : 'Серія активна сьогодні'
              }
            >
              <Flame
                className={`w-3.5 h-3.5 ${
                  isStreakFrozenToday ? 'text-sky-300 fill-sky-300/30' : 'text-orange-400 fill-orange-400'
                }`}
              />
              <span>{streak}</span>
              {isStreakFrozenToday && <Snowflake className="w-3 h-3 text-sky-300" />}
            </div>

            <button
              onClick={() => setShowShareModal(true)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 transition hidden sm:inline-flex"
              title="Поділитися прогресом"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {!user ? (
              <button
                onClick={() => openAuth('login')}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold border border-white/15 transition"
              >
                <User className="w-3.5 h-3.5 text-amber-300" />
                <span>Увійти</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigateToSection('dashboard')}
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 pl-1.5 pr-2.5 py-1 rounded-full text-xs font-bold text-white border border-white/15 transition"
                title="Мій кабінет"
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt={displayUserName} className="w-6 h-6 rounded-full object-cover border border-amber-300 shrink-0" />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-stone-950 text-[11px] font-black flex items-center justify-center shrink-0">
                    {userInitial}
                  </span>
                )}
                <span className="max-w-[75px] sm:max-w-[110px] truncate">{displayUserName}</span>
                <span className="text-sm leading-none">{catStageInfo.current.emoji}</span>
              </button>
            )}

            {!isPro ? (
              <button
                onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                className="flex items-center gap-1 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 px-3 py-1.5 rounded-full text-xs font-black transition shadow-sm"
              >
                <Crown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">PRO</span>
              </button>
            ) : (
              <span className="flex items-center gap-1 bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1.5 rounded-full text-xs font-extrabold">
                <Crown className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden sm:inline">PRO</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* ОСНОВНИЙ КАБІНЕТ: ЛІВИЙ САЙДБАР + РОБОЧА ЗОНА */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex">
        {/* ЛІВИЙ САЙДБАР (на десктопі) */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-white border-r border-[#E6E2D8] p-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="space-y-5">
            {/* Міні-профіль у сайдбарі */}
            <div className="p-3.5 rounded-2xl bg-[#F5F3EE] border border-[#E6E2D8] space-y-2.5">
              <div className="flex items-center gap-2.5">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={displayUserName} className="w-10 h-10 rounded-xl object-cover border border-stone-300 shrink-0" />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-[#0F2922] text-amber-400 font-black text-sm flex items-center justify-center shrink-0">
                    {userInitial}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-extrabold text-stone-900 truncate">{displayUserName}</div>
                  <div className="text-[10px] font-bold text-stone-500 truncate">{getRank()}</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#E6E2D8]">
                <span className="font-bold text-stone-600">Кіт {pet.name}:</span>
                <span className="font-extrabold text-emerald-800">{catStageInfo.current.emoji} {pet.hunger ?? 80}%</span>
              </div>
            </div>

            {/* Меню розділів */}
            <nav className="space-y-1">
              <div className="px-3 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-stone-400">
                Навчання
              </div>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToSection(item.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-[#0F2922] text-white shadow-xs'
                        : 'text-stone-600 hover:bg-[#F5F3EE] hover:text-stone-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      {item.emoji ? (
                        <span className="text-base leading-none">{item.emoji}</span>
                      ) : (
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : item.id === 'errors' && item.errorCount > 0 ? 'text-rose-600' : 'text-stone-400'}`} />
                      )}
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.errorCount > 0 ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white shadow-2xs">
                        {item.errorCount}
                      </span>
                    ) : item.badge ? (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          isActive ? 'bg-amber-400 text-stone-950' : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </nav>

            {/* Картка апгрейду PRO у сайдбарі */}
            {!isPro ? (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0F2922] via-[#16382E] to-[#0F2922] text-white space-y-2.5 shadow-sm">
                <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-extrabold">
                  <Crown className="w-3 h-3" /> Повний курс A1–B2
                </div>
                <div className="text-xs font-extrabold leading-snug">
                  Відкрий усі слова, уроки граматики, банк помилок та безлімітний ШІ
                </div>
                <button
                  type="button"
                  onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                  className="w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs transition"
                >
                  Оформити PRO
                </button>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span>Абонемент PRO активний</span>
                </div>
                <p className="text-[11px] text-emerald-700">{formatProUntilDate(proUntil)}</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E6E2D8] space-y-2">
            <a
              href={LEVEL_TEST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold flex items-center justify-between transition"
            >
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-600" /> Тест на рівень
              </span>
              <ExternalLink className="w-3 h-3 text-amber-700" />
            </a>
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 transition"
              >
                <LogOut className="w-3.5 h-3.5" /> Вийти з акаунта
              </button>
            )}
          </div>
        </aside>

        {/* ПРАВА РОБОЧА ЗОНА (pb-28 lg:pb-24 щоб кнопка ШІ не перекривала нижні картки) */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 pt-6 pb-28 lg:pb-24 space-y-6">
          {/* Хлібні крихти як у сучасному кабінеті */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-stone-500 font-semibold">
              <button type="button" onClick={() => navigateToSection('dashboard')} className="hover:text-stone-900">
                deutsch mit Dmytro
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              <span className="font-extrabold text-stone-900">{activeNavObj.label}</span>
            </div>

            {!user && (
              <button
                type="button"
                onClick={() => openAuth('register')}
                className="text-xs font-bold text-emerald-800 hover:underline"
              >
                Створи акаунт, щоб зберегти прогрес у хмарі →
              </button>
            )}
          </div>

          {showOnboarding && (
            <section className="bg-gradient-to-br from-[#0F2922] via-[#173D33] to-[#0F2922] text-white p-5 sm:p-6 rounded-3xl shadow-md relative overflow-hidden space-y-4 border border-emerald-900">
              <button
                type="button"
                onClick={handleDismissOnboarding}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-emerald-200 hover:text-white transition"
                title="Сховати підказку"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-1.5 pr-8">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-extrabold">
                  <Sparkles className="w-3 h-3" /> Повноцінний курс німецької мови A1–B2
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
                  Вчи лексику та граматику для життя, роботи та іспитів без зубріння
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                  Обирай між <strong className="text-white">Лексикою</strong> (картки, тести, правопис з озвученням носія) та <strong className="text-amber-300">Граматикою</strong> (короткі шпаргалки без води + конструктор речень).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="bg-white/10 rounded-2xl p-3 space-y-1 border border-white/10">
                  <div className="font-extrabold text-amber-300">1. Лексика A1–B2</div>
                  <p className="text-emerald-100/80 leading-snug">
                    Живі слова для побуту, навчання та іспитів Goethe/telc з прикладами.
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3 space-y-1 border border-white/10">
                  <div className="font-extrabold text-emerald-300">2. Граматика без води</div>
                  <p className="text-emerald-100/80 leading-snug">
                    Таблиці порядку слів, типові пастки для українців та інтерактивна практика.
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-3 space-y-1 border border-white/10">
                  <div className="font-extrabold text-amber-200">3. Кіт {pet.name} та монети 🪙</div>
                  <p className="text-emerald-100/80 leading-snug">
                    Виконуй завдання, годуй кота, збирай нагороди і веди власний словник.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={LEVEL_TEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-300 hover:text-amber-200 underline underline-offset-2 inline-flex items-center gap-1"
                >
                  Не знаєш свій рівень? Пройти швидкий тест <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={handleDismissOnboarding}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs transition"
                >
                  Зрозуміло, почати навчання
                </button>
              </div>
            </section>
          )}

          {/* БЛОК «⚡ Швидке тренування дня (3 хв)» — активний із будь-якого розділу */}
          {dailyMixItems.length > 0 && (
            <section className="bg-white border-2 border-amber-400 rounded-3xl p-5 sm:p-8 shadow-md space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[11px] font-extrabold">
                    <Zap className="w-3 h-3 fill-stone-950" /> Мікс дня
                  </span>
                  {!dailyMixCompleted && (
                    <span className="text-xs font-extrabold text-stone-600">
                      Крок <strong className="text-stone-900">{dailyMixIndex + 1}</strong> з {dailyMixItems.length}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDailyMixItems([]);
                    setDailyMixCompleted(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 transition"
                >
                  <X className="w-3.5 h-3.5" /> Вийти з міксу
                </button>
              </div>

              {!dailyMixCompleted && currentDailyMixStep && (
                <>
                  <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all"
                      style={{ width: `${Math.round(((dailyMixIndex + 1) / dailyMixItems.length) * 100)}%` }}
                    />
                  </div>

                  {currentDailyMixStep.kind === 'review_quiz' && (
                    <div className="space-y-5">
                      <div className="text-center space-y-1">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                          {currentDailyMixStep.badge}
                        </span>
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                          {currentDailyMixStep.wordObj.article && (
                            <span className="text-stone-400 font-semibold mr-2">{currentDailyMixStep.wordObj.article}</span>
                          )}
                          {currentDailyMixStep.wordObj.word}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentDailyMixStep.options.map((opt) => {
                          const isChosen = dailyMixAnswer?.userAnswer === opt.translation;
                          const isRight = opt.id === currentDailyMixStep.wordObj.id;
                          let style = 'bg-stone-50 border-stone-200 hover:border-stone-400 text-stone-800';
                          if (dailyMixAnswer) {
                            if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                            else if (isChosen) style = 'bg-rose-50 border-rose-500 text-rose-950';
                            else style = 'bg-stone-50 border-stone-200 opacity-50';
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={Boolean(dailyMixAnswer)}
                              onClick={() => handleCheckDailyMixAnswer(opt)}
                              className={`p-4 rounded-2xl border-2 text-left text-sm transition flex items-center justify-between ${style}`}
                            >
                              <span>{opt.translation}</span>
                              {dailyMixAnswer && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                              {dailyMixAnswer && isChosen && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {dailyMixAnswer && (
                        <div className="flex justify-end pt-1">
                          <button
                            type="button"
                            onClick={handleNextDailyMixStep}
                            className="px-5 py-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                          >
                            <span>{dailyMixIndex + 1 < dailyMixItems.length ? 'Далі' : 'Завершити мікс (+30 🪙)'}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {currentDailyMixStep.kind === 'new_card' && (
                    <div className="space-y-4">
                      <div
                        onClick={() => setDailyMixFlipped((prev) => !prev)}
                        className="bg-[#F5F3EE] border-2 border-[#E6E2D8] hover:border-amber-400 rounded-2xl p-6 min-h-[220px] flex flex-col justify-between cursor-pointer transition"
                      >
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">
                            {currentDailyMixStep.badge} • {currentDailyMixStep.wordObj.level}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakGerman(currentDailyMixStep.wordObj.word, currentDailyMixStep.wordObj.article);
                            }}
                            className="p-2.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-center my-4 space-y-2">
                          {currentDailyMixStep.wordObj.article && (
                            <span className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-bold border ${getArticleColor(currentDailyMixStep.wordObj.article)}`}>
                              {currentDailyMixStep.wordObj.article}
                            </span>
                          )}
                          <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                            {currentDailyMixStep.wordObj.word}
                          </h3>
                          {dailyMixFlipped ? (
                            <div className="pt-3 mt-3 border-t border-stone-200 space-y-1">
                              <p className="text-xl font-bold text-amber-700">{currentDailyMixStep.wordObj.translation}</p>
                              {currentDailyMixStep.wordObj.example && (
                                <p className="text-xs text-stone-600 italic">«{currentDailyMixStep.wordObj.example}»</p>
                              )}
                            </div>
                          ) : (
                            <p className="text-xs text-stone-400 pt-2">Натисни на картку, щоб відкрити переклад</p>
                          )}
                        </div>
                        <div />
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleNextDailyMixStep}
                          className="px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                        >
                          <span>Запам’ятав (+10 🪙)</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {currentDailyMixStep.kind === 'grammar' && currentDailyMixStep.exercise && (
                    <div className="space-y-4">
                      <div className="bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-4">
                        <span className="text-[10px] font-extrabold uppercase text-emerald-800">
                          {currentDailyMixStep.badge}
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-stone-900 mt-1">
                          {currentDailyMixStep.exercise.prompt}
                        </h3>
                      </div>

                      {currentDailyMixStep.exercise.type === 'choice' && (
                        <div className="space-y-2">
                          {currentDailyMixStep.exercise.options.map((opt, i) => {
                            const isChosen = dailyMixAnswer?.userAnswer === opt;
                            const isRight = opt === currentDailyMixStep.exercise.answer;
                            let style = 'bg-white border-stone-200 hover:border-stone-400 text-stone-800';
                            if (dailyMixAnswer) {
                              if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                              else if (isChosen) style = 'bg-rose-50 border-rose-500 text-rose-950';
                              else style = 'bg-stone-50 border-stone-200 opacity-50';
                            }
                            return (
                              <button
                                key={i}
                                type="button"
                                disabled={Boolean(dailyMixAnswer)}
                                onClick={() => handleCheckDailyMixAnswer(opt)}
                                className={`w-full p-3.5 rounded-2xl border-2 text-left text-sm transition flex items-center justify-between ${style}`}
                              >
                                <span>{opt}</span>
                                {dailyMixAnswer && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                                {dailyMixAnswer && isChosen && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {currentDailyMixStep.exercise.type === 'builder' && (
                        <div className="space-y-3">
                          <div className="min-h-[56px] p-3 rounded-2xl border-2 border-dashed border-stone-300 bg-[#F5F3EE] flex flex-wrap gap-2">
                            {dailyMixBuiltTokens.length === 0 ? (
                              <span className="text-xs text-stone-400">Обери слова для речення...</span>
                            ) : (
                              dailyMixBuiltTokens.map((tok) => (
                                <button
                                  key={tok.id}
                                  type="button"
                                  disabled={Boolean(dailyMixAnswer)}
                                  onClick={() => setDailyMixBuiltTokens((prev) => prev.filter((x) => x.id !== tok.id))}
                                  className="px-3 py-1.5 rounded-xl bg-[#0F2922] text-white text-xs font-bold"
                                >
                                  {tok.text}
                                </button>
                              ))
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {currentDailyMixStep.exercise.tokens.map((t, idx) => {
                              const id = `dm_tok_${dailyMixIndex}_${idx}`;
                              const used = dailyMixBuiltTokens.some((x) => x.id === id);
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  disabled={used || Boolean(dailyMixAnswer)}
                                  onClick={() => setDailyMixBuiltTokens((prev) => [...prev, { id, text: t }])}
                                  className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold ${
                                    used ? 'bg-stone-100 border-stone-200 text-stone-300' : 'bg-white border-stone-300 text-stone-800'
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                          {!dailyMixAnswer && (
                            <button
                              type="button"
                              disabled={dailyMixBuiltTokens.length === 0}
                              onClick={() => handleCheckDailyMixAnswer()}
                              className="w-full py-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 disabled:opacity-40 text-white text-xs sm:text-sm font-bold"
                            >
                              Перевірити речення
                            </button>
                          )}
                        </div>
                      )}

                      {currentDailyMixStep.exercise.type === 'fill' && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleCheckDailyMixAnswer();
                          }}
                          className="space-y-3"
                        >
                          <input
                            type="text"
                            disabled={Boolean(dailyMixAnswer)}
                            value={dailyMixFillInput}
                            onChange={(e) => setDailyMixFillInput(e.target.value)}
                            placeholder={currentDailyMixStep.exercise.placeholder || 'Введи відповідь...'}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-stone-200 focus:border-amber-400 focus:outline-none text-sm font-bold text-stone-900"
                          />
                          {!dailyMixAnswer && (
                            <button
                              type="submit"
                              disabled={!dailyMixFillInput.trim()}
                              className="w-full py-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 disabled:opacity-40 text-white text-xs sm:text-sm font-bold"
                            >
                              Перевірити
                            </button>
                          )}
                        </form>
                      )}

                      {dailyMixAnswer && (
                        <div
                          className={`p-3.5 rounded-2xl border space-y-2 ${
                            dailyMixAnswer.isCorrect
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                              : 'bg-rose-50 border-rose-300 text-rose-950'
                          }`}
                        >
                          <div className="text-xs font-extrabold">
                            {dailyMixAnswer.isCorrect
                              ? '✓ Правильно! +10 XP • +10 🪙'
                              : `✗ Правильно: «${currentDailyMixStep.exercise.answer}»`}
                          </div>
                          <p className="text-xs text-stone-700">{currentDailyMixStep.exercise.explanation}</p>
                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={handleNextDailyMixStep}
                              className="px-5 py-2 rounded-xl bg-[#0F2922] text-white text-xs font-bold inline-flex items-center gap-1.5"
                            >
                              <span>{dailyMixIndex + 1 < dailyMixItems.length ? 'Далі' : 'Завершити мікс (+30 🪙)'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {dailyMixCompleted && (
                <div className="text-center py-5 space-y-4">
                  <div className="text-4xl">⚡🏆</div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-extrabold text-stone-900">Мікс дня виконано!</h3>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Ти отримав <strong>+30 бонусних монет і XP</strong> та підтримав щоденну серію.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDailyMixItems([]);
                      setDailyMixCompleted(false);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#0F2922] text-white text-xs sm:text-sm font-bold hover:bg-emerald-950 transition"
                  >
                    Повернутися до кабінету
                  </button>
                </div>
              )}
            </section>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 1: ГОЛОВНИЙ КАБІНЕТ (DASHBOARD)                    */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'dashboard' && (
            <div className="space-y-6">
              {/* Вітальний банер кабінету + Кнопка Міксу дня */}
              <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="relative shrink-0">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={displayUserName} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#E6E2D8] shadow-xs" />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F2922] to-emerald-800 text-amber-400 text-2xl font-black flex items-center justify-center shadow-xs">
                        {userInitial}
                      </div>
                    )}
                    {user && (
                      <>
                        <button
                          type="button"
                          onClick={() => avatarInputRef.current?.click()}
                          disabled={savingProfile}
                          className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 flex items-center justify-center shadow-sm transition"
                          title="Змінити фото"
                        >
                          <Camera className="w-3 h-3" />
                        </button>
                        <input ref={avatarInputRef} type="file" accept="image/*" onChange={handleAvatarFileChange} className="hidden" />
                      </>
                    )}
                  </div>

                  <div className="min-w-0 space-y-1">
                    {!isEditingName ? (
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 truncate">
                          Вітаю, {displayUserName}!
                        </h2>
                        {user && (
                          <button
                            type="button"
                            onClick={() => { setNameDraft(fullName); setIsEditingName(true); }}
                            className="p-1 rounded-lg text-stone-400 hover:text-amber-700 hover:bg-amber-100/60 transition"
                            title="Змінити ім’я"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ) : (
                      <form onSubmit={handleSaveProfileName} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          maxLength={40}
                          autoFocus
                          value={nameDraft}
                          onChange={(e) => setNameDraft(e.target.value)}
                          placeholder="Твоє ім’я..."
                          className="px-2.5 py-1 rounded-lg border border-amber-400 bg-white text-sm font-bold text-stone-900"
                        />
                        <button type="submit" disabled={savingProfile} className="p-1.5 rounded-lg bg-emerald-700 text-white">
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => setIsEditingName(false)} className="p-1.5 rounded-lg bg-stone-200 text-stone-600">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    )}

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-stone-600">{getRank()}</span>
                      {isPro ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full text-[11px] font-extrabold">
                          <Crown className="w-3 h-3 text-amber-600" /> PRO {formatProUntilDate(proUntil)}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                          className="inline-flex items-center gap-1 bg-amber-100 hover:bg-amber-200 text-amber-950 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold transition"
                        >
                          <Crown className="w-3 h-3 text-amber-600" /> Отримати PRO
                        </button>
                      )}
                      {profileSavedMsg && <span className="text-emerald-700 font-bold">{profileSavedMsg}</span>}
                    </div>
                  </div>
                </div>

                {/* Кнопка Мікс дня */}
                <div className="bg-gradient-to-r from-amber-50 via-orange-50/80 to-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 sm:px-4 flex items-center justify-between gap-3 shrink-0">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[10px] font-black inline-flex items-center gap-1">
                        <Zap className="w-3 h-3 fill-stone-950" /> 3 хв
                      </span>
                      <span className="text-xs font-extrabold text-stone-900">Мікс дня</span>
                    </div>
                    <p className="text-[11px] text-stone-600 mt-0.5">
                      {isDailyMixDoneToday ? 'Виконано сьогодні ✓ (+30 🪙)' : '7 завдань • +30 бонусних 🪙'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartDailyMix}
                    className="px-3.5 py-2 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white text-xs font-extrabold transition shrink-0"
                  >
                    {isDailyMixDoneToday ? 'Ще раз' : 'Старт'}
                  </button>
                </div>
              </section>

              {/* Банер-нагадування про Smart Error Bank, якщо є помилки */}
              {errorBank.length > 0 && (
                <section className="bg-gradient-to-r from-rose-50 via-white to-amber-50/60 border-2 border-rose-200 rounded-3xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {errorBank.length}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                        У банку помилок накопичилося <span className="text-rose-600">{errorBank.length} завдань</span>
                      </div>
                      <p className="text-xs text-stone-600">
                        {isPro
                          ? 'Відпрацюй їх зараз, щоб закрити слабкі місця та отримати +15 🪙 за кожне.'
                          : 'Відкрий PRO, щоб розібрати всі свої помилки зі слів та граматики.'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToSection('errors')}
                    className="shrink-0 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <span>Перейти до помилок</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </section>
              )}

              {/* Швидкі тренажери у стилі референсу */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-emerald-700" /> Тренажери та розділи курсу
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <button
                    type="button"
                    onClick={() => { handleModeChange('cards'); navigateToSection('vocabulary'); }}
                    className="bg-white border border-[#E6E2D8] hover:border-emerald-500 rounded-3xl p-5 text-left transition shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-2xl group-hover:scale-105 transition">
                        🗂️
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black">
                        БАЗА
                      </span>
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-stone-900">Картки слів</div>
                      <p className="text-xs text-stone-500 mt-1 leading-snug">
                        Артиклі der/die/das, множина, приклади та озвучення носія.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => { handleModeChange('quiz'); navigateToSection('vocabulary'); }}
                    className="bg-white border border-[#E6E2D8] hover:border-amber-500 rounded-3xl p-5 text-left transition shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl group-hover:scale-105 transition">
                        ⚡
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10px] font-black">
                        +20 🪙
                      </span>
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-stone-900">Експрес-тест</div>
                      <p className="text-xs text-stone-500 mt-1 leading-snug">
                        Швидка перевірка перекладу з розбором усіх помилок після сесії.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => { handleModeChange('spelling'); navigateToSection('vocabulary'); }}
                    className="bg-white border border-[#E6E2D8] hover:border-rose-400 rounded-3xl p-5 text-left transition shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-2xl group-hover:scale-105 transition">
                        ✍️
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-black">
                        +25 🪙
                      </span>
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-stone-900">Артиклі та правопис</div>
                      <p className="text-xs text-stone-500 mt-1 leading-snug">
                        Тренажер der/die/das, великих літер та німецьких умлаутів.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateToSection('grammar')}
                    className="bg-white border border-[#E6E2D8] hover:border-[#0F2922] rounded-3xl p-5 text-left transition shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#0F2922] text-amber-400 flex items-center justify-center text-2xl group-hover:scale-105 transition">
                        🧩
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0F2922] text-amber-300 text-[10px] font-black">
                        A1–B2
                      </span>
                    </div>
                    <div>
                      <div className="font-extrabold text-base text-stone-900">Граматика та іспити</div>
                      <p className="text-xs text-stone-500 mt-1 leading-snug">
                        {GRAMMAR_LESSONS.length} модулів із таблицями, конструктором речень та тестами.
                      </p>
                    </div>
                  </button>
                </div>
              </section>

              {/* Прогрес за рівнями A1–B2 + Картка Кота */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Ліва колонка (2/3): Карта прогресу A1–B2 */}
                <section className="lg:col-span-2 bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-extrabold text-stone-900">Твій прогрес за рівнями A1–B2</h3>
                      <p className="text-xs text-stone-500">Натисни на рівень, щоб перейти до його слів або граматики</p>
                    </div>
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F5F3EE] text-stone-800 border border-[#E6E2D8]">
                      {learnedIds.length} слів • {completedGrammarIds.length} тем
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {levelProgressSummary.map((item) => {
                      const lvlTheme = LEVEL_STYLES[item.level] || LEVEL_STYLES.A1;
                      return (
                        <div
                          key={item.level}
                          className="p-4 rounded-2xl bg-[#F5F3EE]/70 border border-[#E6E2D8] space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-0.5 rounded-lg text-xs font-black border ${lvlTheme.badge}`}>
                                {item.level}
                              </span>
                              <span className="text-sm font-extrabold text-stone-900">{lvlTheme.subtitle}</span>
                            </div>
                            <span className="text-xs font-bold text-stone-500">{item.percent}%</span>
                          </div>

                          <div className="space-y-1.5 text-[11px]">
                            <div className="flex justify-between text-stone-600 font-semibold">
                              <span>Лексика: {item.learned} / {item.total}</span>
                              <span>Граматика: {item.doneGrammar} / {item.totalGrammar}</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                              <div className={`h-full rounded-full transition-all ${lvlTheme.bar}`} style={{ width: `${item.percent}%` }} />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                handleSelectModule(item.level, selectedCategory);
                                navigateToSection('vocabulary');
                              }}
                              className="py-1.5 px-2.5 rounded-xl bg-white hover:bg-stone-100 border border-[#E6E2D8] text-[11px] font-extrabold text-stone-800 transition"
                            >
                              Слова {item.level}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setGrammarLevel(item.level);
                                setActiveGrammarLesson(null);
                                navigateToSection('grammar');
                              }}
                              className="py-1.5 px-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-[11px] font-extrabold text-white transition"
                            >
                              Граматика {item.level}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Права колонка (1/3): Кіт + Найближча ачівка */}
                <div className="space-y-4">
                  <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 shadow-xs space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Твій напарник</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10px] font-extrabold">
                        {catStageInfo.current.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="relative w-16 h-16 rounded-2xl bg-amber-50 border-2 border-amber-200 flex items-center justify-center text-4xl shrink-0">
                        <span>{catStageInfo.current.emoji}</span>
                        {equippedAccessoryObj && (
                          <span className="absolute -top-2 -right-2 text-xl bg-white rounded-full p-0.5 shadow-xs border border-amber-200">
                            {equippedAccessoryObj.icon}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-base font-extrabold text-stone-900">{pet.name}</div>
                        <div className="text-[11px] font-semibold text-stone-500">{catStageInfo.current.title}</div>
                        <div className="flex items-center gap-2 mt-1 text-xs font-bold text-rose-700">
                          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> Ситість: {pet.hunger ?? 80}%
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 bg-[#F5F3EE] p-3 rounded-2xl leading-snug">
                      {catReaction}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigateToSection('pet')}
                      className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Відкрити крамничку ({coins} 🪙)
                    </button>
                  </section>

                  {nextAchievement && (
                    <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 shadow-xs space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-extrabold text-stone-900">
                          Наступна ачівка: {nextAchievement.icon} {nextAchievement.title}
                        </span>
                        <span className="font-bold text-amber-700">
                          {nextAchievement.current}/{nextAchievement.target}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: `${nextAchievement.percent}%` }} />
                      </div>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-stone-500">{nextAchievement.desc}</span>
                        <button
                          type="button"
                          onClick={() => navigateToSection('achievements')}
                          className="text-[11px] font-extrabold text-emerald-800 hover:underline shrink-0 ml-2"
                        >
                          Усі ({unlockedCount}/{userAchievements.length}) →
                        </button>
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 2: SMART ERROR BANK («РОБОТА НАД ПОМИЛКАМИ»)      */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'errors' && (
            <div className="space-y-5">
              {/* Верхній банер Smart Error Bank */}
              <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black">
                      <AlertTriangle className="w-3 h-3" /> Smart Error Bank
                    </span>
                    {errorBank.length > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-black">
                        Накопичено: {errorBank.length}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900">
                    Робота над помилками
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600">
                    Сюди автоматично потрапляють усі слова та граматичні правила, у яких були помилки. Виправ завдання правильно — і воно зникне зі списку!
                  </p>
                </div>

                {errorBank.length > 0 && (
                  isPro ? (
                    <button
                      type="button"
                      onClick={() => handleStartErrorItemPractice(errorBank[0])}
                      className="shrink-0 px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition"
                    >
                      <Zap className="w-4 h-4" /> Відпрацювати помилки ({errorBank.length})
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                      className="shrink-0 px-5 py-3 rounded-2xl bg-[#0F2922] hover:bg-emerald-950 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      <Crown className="w-4 h-4 text-amber-400" /> Розібрати в PRO
                    </button>
                  )
                )}
              </section>

              {/* Якщо помилок немає */}
              {errorBank.length === 0 ? (
                <section className="bg-white border border-[#E6E2D8] rounded-3xl p-8 text-center space-y-3 shadow-xs">
                  <div className="w-14 h-14 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-3xl">
                    ✨
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-stone-900">
                    Банк помилок порожній!
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                    У тебе зараз немає жодної невиправленої помилки. Проходь тести в «Лексиці» або уроки в «Граматиці» — будь-який промах автоматично збережеться тут для закріплення.
                  </p>
                </section>
              ) : !isPro ? (
                /* FREE-ВЕРСІЯ: ТРИГЕР КОНВЕРСІЇ У PRO */
                <section className="bg-white border-2 border-rose-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="bg-gradient-to-br from-rose-50 via-amber-50/60 to-white border border-rose-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="text-base sm:text-lg font-extrabold text-stone-900">
                        У тебе накопичилося <span className="text-rose-600">{errorBank.length} помилок</span> — розбери їх у PRO
                      </div>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        У базі зафіксовано{' '}
                        <strong>{errorBank.filter((e) => e.kind === 'word').length} слів</strong> та{' '}
                        <strong>{errorBank.filter((e) => e.kind === 'grammar').length} граматичних завдань</strong>, де ти помилився. Повний тренажер помилок доступний у підписці PRO.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                      className="shrink-0 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition"
                    >
                      <Crown className="w-4 h-4" /> Відкрити розбір у PRO
                    </button>
                  </div>

                  {/* Прев’ю заблокованих помилок (видно тему і рівень, відповідь прихована) */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                      Зафіксовані промахи ({errorBank.length}):
                    </div>
                    <div className="divide-y divide-stone-100 border border-[#E6E2D8] rounded-2xl bg-[#F5F3EE]/60">
                      {errorBank.slice(0, 10).map((item) => (
                        <div key={item.uid} className="p-4 flex items-center justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                                item.kind === 'word' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
                              }`}>
                                {item.kind === 'word' ? 'Слово' : 'Граматика'} • {item.level}
                              </span>
                              <span className="text-[11px] font-bold text-rose-600">
                                Помилок: {item.mistakesCount}
                              </span>
                            </div>
                            <div className="text-xs sm:text-sm font-extrabold text-stone-900 truncate">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-stone-400 select-none blur-[3px]">
                              Правильна відповідь прихована у PRO
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                            className="shrink-0 px-3 py-2 rounded-xl bg-stone-200/80 hover:bg-amber-200 text-stone-700 hover:text-stone-950 text-xs font-bold inline-flex items-center gap-1 transition"
                          >
                            <Lock className="w-3.5 h-3.5" /> PRO
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              ) : activeErrorTrainItem ? (
                /* PRO-ВЕРСІЯ: АКТИВНИЙ ТРЕНАЖЕР ВИПРАВЛЕННЯ ПОМИЛКИ */
                <section className="bg-white border-2 border-[#0F2922] rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
                  <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-4">
                    <button
                      type="button"
                      onClick={() => setActiveErrorTrainItem(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 transition"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> До списку помилок ({errorBank.length})
                    </button>
                    <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold">
                      Виправлення (+15 🪙)
                    </span>
                  </div>

                  {activeErrorTrainItem.kind === 'word' && activeErrorTrainItem.wordObj && (
                    <div className="space-y-5">
                      <div className="text-center space-y-1">
                        <span className="text-[11px] font-extrabold uppercase text-amber-700">
                          Пригадай правильний переклад • {activeErrorTrainItem.level}
                        </span>
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                          {activeErrorTrainItem.title}
                        </h3>
                        {activeErrorTrainItem.lastWrong && (
                          <p className="text-xs text-rose-600">
                            Минулого разу ти обрав: <strong>«{activeErrorTrainItem.lastWrong}»</strong>
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {errorTrainOptions.map((opt) => {
                          const isChosen = errorTrainAnswer?.userAnswer === opt.translation;
                          const isRight = opt.id === activeErrorTrainItem.wordObj.id;
                          let style = 'bg-[#F5F3EE] border-[#E6E2D8] hover:border-stone-400 text-stone-800';
                          if (errorTrainAnswer) {
                            if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                            else if (isChosen) style = 'bg-rose-50 border-rose-500 text-rose-950';
                            else style = 'bg-stone-50 border-stone-200 opacity-50';
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={Boolean(errorTrainAnswer)}
                              onClick={() => handleCheckErrorTrain(opt)}
                              className={`p-4 rounded-2xl border-2 text-left text-sm transition flex items-center justify-between ${style}`}
                            >
                              <span>{opt.translation}</span>
                              {errorTrainAnswer && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                              {errorTrainAnswer && isChosen && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeErrorTrainItem.kind === 'grammar' && activeErrorTrainItem.exercise && (
                    <div className="space-y-4">
                      <div className="bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-4 space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-emerald-800">
                          {activeErrorTrainItem.lessonTitle}
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-stone-900">
                          {activeErrorTrainItem.exercise.prompt}
                        </h3>
                        {activeErrorTrainItem.lastWrong && (
                          <p className="text-xs text-rose-600">
                            Попередня помилкова відповідь: <strong>«{activeErrorTrainItem.lastWrong}»</strong>
                          </p>
                        )}
                      </div>

                      {activeErrorTrainItem.exercise.type === 'choice' && (
                        <div className="space-y-2">
                          {activeErrorTrainItem.exercise.options.map((opt, idx) => {
                            const isChosen = errorTrainAnswer?.userAnswer === opt;
                            const isRight = opt === activeErrorTrainItem.exercise.answer;
                            let style = 'bg-white border-stone-200 hover:border-stone-400 text-stone-800';
                            if (errorTrainAnswer) {
                              if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                              else if (isChosen) style = 'bg-rose-50 border-rose-500 text-rose-950';
                              else style = 'bg-stone-50 border-stone-200 opacity-50';
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={Boolean(errorTrainAnswer)}
                                onClick={() => handleCheckErrorTrain(opt)}
                                className={`w-full p-3.5 rounded-2xl border-2 text-left text-sm transition flex items-center justify-between ${style}`}
                              >
                                <span>{opt}</span>
                                {errorTrainAnswer && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                                {errorTrainAnswer && isChosen && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {activeErrorTrainItem.exercise.type === 'builder' && (
                        <div className="space-y-3">
                          <div className="min-h-[56px] p-3 rounded-2xl border-2 border-dashed border-stone-300 bg-[#F5F3EE] flex flex-wrap gap-2">
                            {errorTrainBuiltTokens.length === 0 ? (
                              <span className="text-xs text-stone-400">Збери правильне речення...</span>
                            ) : (
                              errorTrainBuiltTokens.map((tok) => (
                                <button
                                  key={tok.id}
                                  type="button"
                                  disabled={Boolean(errorTrainAnswer)}
                                  onClick={() => setErrorTrainBuiltTokens((prev) => prev.filter((x) => x.id !== tok.id))}
                                  className="px-3 py-1.5 rounded-xl bg-[#0F2922] text-white text-xs font-bold"
                                >
                                  {tok.text}
                                </button>
                              ))
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {activeErrorTrainItem.exercise.tokens.map((t, idx) => {
                              const id = `err_tok_${idx}`;
                              const used = errorTrainBuiltTokens.some((x) => x.id === id);
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  disabled={used || Boolean(errorTrainAnswer)}
                                  onClick={() => setErrorTrainBuiltTokens((prev) => [...prev, { id, text: t }])}
                                  className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold ${
                                    used ? 'bg-stone-100 border-stone-200 text-stone-300' : 'bg-white border-stone-300 text-stone-800'
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                          {!errorTrainAnswer && (
                            <button
                              type="button"
                              disabled={errorTrainBuiltTokens.length === 0}
                              onClick={() => handleCheckErrorTrain()}
                              className="w-full py-2.5 rounded-xl bg-[#0F2922] text-white text-xs sm:text-sm font-bold disabled:opacity-40"
                            >
                              Перевірити
                            </button>
                          )}
                        </div>
                      )}

                      {activeErrorTrainItem.exercise.type === 'fill' && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleCheckErrorTrain();
                          }}
                          className="space-y-3"
                        >
                          <input
                            type="text"
                            disabled={Boolean(errorTrainAnswer)}
                            value={errorTrainFillInput}
                            onChange={(e) => setErrorTrainFillInput(e.target.value)}
                            placeholder={activeErrorTrainItem.exercise.placeholder || 'Введи правильну форму...'}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-stone-200 focus:border-amber-400 focus:outline-none text-sm font-bold"
                          />
                          {!errorTrainAnswer && (
                            <button
                              type="submit"
                              disabled={!errorTrainFillInput.trim()}
                              className="w-full py-2.5 rounded-xl bg-[#0F2922] text-white text-xs sm:text-sm font-bold disabled:opacity-40"
                            >
                              Перевірити
                            </button>
                          )}
                        </form>
                      )}
                    </div>
                  )}

                  {errorTrainAnswer && (
                    <div className={`p-4 rounded-2xl border-2 space-y-2 ${
                      errorTrainAnswer.isCorrect
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : 'bg-rose-50 border-rose-400 text-rose-950'
                    }`}>
                      <div className="text-xs sm:text-sm font-extrabold">
                        {errorTrainAnswer.isCorrect
                          ? '✓ Помилку виправлено та видалено зі списку! +15 XP • +15 🪙'
                          : `✗ Поки невірно. Правильно: «${activeErrorTrainItem.subtitle}»`}
                      </div>
                      {activeErrorTrainItem.exercise?.explanation && (
                        <p className="text-xs text-stone-700 bg-white/80 p-2.5 rounded-xl">
                          💡 {activeErrorTrainItem.exercise.explanation}
                        </p>
                      )}
                      <div className="flex justify-end gap-2 pt-1">
                        {errorBank.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => handleStartErrorItemPractice(errorBank[0])}
                            className="px-5 py-2.5 rounded-xl bg-[#0F2922] text-white text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <span>Наступна помилка</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveErrorTrainItem(null)}
                            className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold"
                          >
                            Готово! Усі помилки виправлено
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </section>
              ) : (
                /* PRO-ВЕРСІЯ: ПОВНИЙ СПИСОК ПОМИЛОК ІЗ ФІЛЬТРОМ */
                <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: 'all', label: `Усі (${errorBank.length})` },
                        { id: 'word', label: `Слова (${errorBank.filter((e) => e.kind === 'word').length})` },
                        { id: 'grammar', label: `Граматика (${errorBank.filter((e) => e.kind === 'grammar').length})` },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setErrorFilter(f.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
                            errorFilter === f.id
                              ? 'bg-[#0F2922] text-white'
                              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-stone-100 border border-[#E6E2D8] rounded-2xl bg-[#F5F3EE]/50">
                    {errorBank
                      .filter((item) => errorFilter === 'all' || item.kind === errorFilter)
                      .map((item) => (
                        <div key={item.uid} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                                item.kind === 'word' ? 'bg-amber-100 text-amber-950' : 'bg-emerald-100 text-emerald-950'
                              }`}>
                                {item.kind === 'word' ? 'Лексика' : item.lessonTitle || 'Граматика'} • {item.level}
                              </span>
                              <span className="text-[11px] font-bold text-rose-600">
                                Помилок: {item.mistakesCount}
                              </span>
                            </div>
                            <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                              {item.title}
                            </div>
                            <div className="text-xs text-emerald-800 font-semibold">
                              Правильно: {item.subtitle}
                            </div>
                            {item.lastWrong && (
                              <div className="text-[11px] text-rose-600">
                                Твоя відповідь: «{item.lastWrong}»
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleStartErrorItemPractice(item)}
                              className="px-3.5 py-2 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white text-xs font-extrabold transition"
                            >
                              Виправити (+15 🪙)
                            </button>
                            <button
                              type="button"
                              onClick={() => resolveErrorFromBank(item.uid)}
                              className="p-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-stone-400 hover:text-stone-700 transition"
                              title="Прибрати зі списку"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 3: КІТ ТА КРАМНИЧКА (ПОВНА СТОРІНКА)               */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'pet' && (
            <div className="space-y-5">
              <section className="bg-gradient-to-br from-amber-50 via-orange-50/60 to-white border-2 border-amber-200 rounded-3xl p-6 text-center space-y-4 shadow-xs">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-3 py-1 rounded-full bg-amber-200/80 text-amber-950 font-extrabold">
                    {catStageInfo.current.badge} • {catStageInfo.current.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-amber-200 font-extrabold text-amber-900">
                    <Coins className="w-4 h-4 text-amber-500" /> {coins} монет
                  </span>
                </div>

                <div className="relative w-28 h-28 mx-auto rounded-3xl bg-white border-2 border-amber-200 shadow-sm flex items-center justify-center text-6xl select-none">
                  <span>{catStageInfo.current.emoji}</span>
                  {equippedAccessoryObj && (
                    <span className="absolute -top-3 -right-3 text-3xl bg-amber-50 border border-amber-200 rounded-2xl p-1 shadow-xs">
                      {equippedAccessoryObj.icon}
                    </span>
                  )}
                </div>

                <div>
                  {!isEditingPetName ? (
                    <div className="inline-flex items-center gap-2">
                      <h2 className="text-2xl font-extrabold text-stone-900">{pet.name}</h2>
                      <button
                        type="button"
                        onClick={() => { setPetNameDraft(pet.name); setIsEditingPetName(true); }}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-amber-700 hover:bg-amber-100"
                        title="Перейменувати кота"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSavePetName} className="inline-flex items-center gap-1.5">
                      <input
                        type="text"
                        maxLength={25}
                        autoFocus
                        value={petNameDraft}
                        onChange={(e) => setPetNameDraft(e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-amber-400 bg-white text-sm font-bold text-stone-900"
                      />
                      <button type="submit" className="p-2 rounded-xl bg-emerald-700 text-white">
                        <Check className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => setIsEditingPetName(false)} className="p-2 rounded-xl bg-stone-200 text-stone-600">
                        <X className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-md mx-auto">{catReaction}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto text-left pt-1">
                  <div className="bg-white p-3.5 rounded-2xl border border-rose-100 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-rose-700 flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> Ситість
                      </span>
                      <span className="text-stone-800">{pet.hunger ?? 80}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-rose-100 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full transition-all" style={{ width: `${pet.hunger ?? 80}%` }} />
                    </div>
                    <p className="text-[11px] text-stone-500">
                      {(pet.hunger ?? 80) >= 70
                        ? 'Від 70% — 1-ша підказка в тестах безкоштовно!'
                        : 'Погодуй до 70%, щоб відкрити безкоштовну підказку 💡'}
                    </p>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-amber-100 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-amber-800">Ріст кота</span>
                      <span className="text-stone-800">
                        {catStageInfo.next ? `${pet.xp || 0} / ${catStageInfo.next.minXp} XP` : 'MAX'}
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${catStageInfo.progressPercent}%` }} />
                    </div>
                    <p className="text-[11px] text-stone-500">
                      {catStageInfo.next ? `Наступний етап: «${catStageInfo.next.title}»` : 'Максимальний рівень!'}
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-stone-500">
                    Крамничка смаколиків та VIP-аксесуарів
                  </h3>
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    Баланс: {coins} 🪙
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {SHOP_ITEMS.map((item) => {
                    const isAccessory = item.type === 'accessory';
                    const isOwned = isAccessory && (pet.ownedItems || []).includes(item.id);
                    const isEquipped = isAccessory && pet.equippedAccessory === item.id;
                    const canAfford = coins >= item.price;

                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-[#E6E2D8] bg-[#F5F3EE]/60"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-3xl shrink-0">{item.icon}</span>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-extrabold text-stone-900 truncate flex items-center gap-1.5">
                              <span>{item.name}</span>
                              {item.price >= 1000 && (
                                <span className="px-1.5 py-0.2 rounded bg-[#0F2922] text-amber-300 text-[9px] font-black">
                                  VIP
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-stone-500 leading-snug">{item.desc}</div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleBuyShopItem(item)}
                          disabled={!isOwned && !canAfford}
                          className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                            isEquipped
                              ? 'bg-emerald-700 text-white'
                              : isOwned
                                ? 'bg-stone-200 hover:bg-stone-300 text-stone-800'
                                : canAfford
                                  ? 'bg-amber-400 hover:bg-amber-300 text-stone-950 shadow-xs'
                                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                          }`}
                        >
                          {isEquipped ? 'Одягнено ✓' : isOwned ? 'Одягнути' : `${item.price} 🪙`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 4: СЛОВНИК (БАЗА + ПРИВАТНИЙ СЛОВНИК)              */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'dictionary' && (
            <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="grid grid-cols-2 gap-2 bg-[#F5F3EE] p-1.5 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setDictSubTab('base')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                    dictSubTab === 'base' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Вивчені з бази ({learnedWordsList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDictSubTab('custom')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                    dictSubTab === 'custom' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Мій власний словник ({customWords.length})
                </button>
              </div>

              {dictSubTab === 'custom' ? (
                <div className="space-y-4">
                  <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-950 leading-relaxed">
                    <strong>Твій особистий словник.</strong> Додавай сюди будь-які слова із занять чи книг — вони збережені приватно для тебе, і ти можеш тренувати їх на картках, у тесті та правописі.
                  </div>

                  <form onSubmit={handleAddCustomWord} className="bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-4 space-y-3">
                    <div className="text-xs font-extrabold text-stone-800">Додати нове слово:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <select
                        value={newCustomArticle}
                        onChange={(e) => setNewCustomArticle(e.target.value)}
                        className="px-3 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-bold text-stone-800 focus:outline-none focus:border-amber-400"
                      >
                        <option value="">Без артикля</option>
                        <option value="der">der</option>
                        <option value="die">die</option>
                        <option value="das">das</option>
                      </select>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={newCustomWord}
                        onChange={(e) => setNewCustomWord(e.target.value)}
                        placeholder="Німецьке слово..."
                        className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-bold text-stone-900 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={newCustomTranslation}
                        onChange={(e) => setNewCustomTranslation(e.target.value)}
                        placeholder="Переклад українською..."
                        className="px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs text-stone-900 focus:outline-none focus:border-amber-400"
                      />
                      <input
                        type="text"
                        maxLength={160}
                        value={newCustomExample}
                        onChange={(e) => setNewCustomExample(e.target.value)}
                        placeholder="Приклад речення (необов’язково)..."
                        className="px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs text-stone-700 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!newCustomWord.trim() || !newCustomTranslation.trim()}
                      className="w-full py-3 rounded-xl bg-[#0F2922] hover:bg-emerald-950 disabled:opacity-40 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
                    >
                      <Plus className="w-4 h-4 text-amber-400" /> Зберегти у мій словник
                    </button>
                  </form>

                  {customWords.length > 0 && (
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartCustomPractice('cards')}
                        className="py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs transition"
                      >
                        Картки ({customWords.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartCustomPractice('quiz')}
                        className="py-2.5 px-3 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white font-bold text-xs transition"
                      >
                        Тест
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartCustomPractice('spelling')}
                        className="py-2.5 px-3 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white font-bold text-xs transition"
                      >
                        Правопис
                      </button>
                    </div>
                  )}

                  {customWords.length === 0 ? (
                    <p className="text-xs text-stone-400 bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-8 text-center">
                      У твоєму приватному словнику поки немає слів. Додай перше слово у формі вище!
                    </p>
                  ) : (
                    <div className="divide-y divide-stone-100 border border-[#E6E2D8] rounded-2xl bg-[#F5F3EE]/50">
                      {customWords.map((cw) => (
                        <div key={cw.id} className="flex items-center justify-between gap-2 px-4 py-3 text-xs">
                          <div className="min-w-0">
                            <div className="font-extrabold text-stone-900 truncate">
                              {cw.article ? `${cw.article} ` : ''}{cw.word}
                              <span className="font-normal text-stone-500 ml-1.5">— {cw.translation}</span>
                            </div>
                            {cw.example && <div className="text-[11px] text-stone-400 truncate">«{cw.example}»</div>}
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakGerman(cw.word, cw.article)}
                              className="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 transition"
                              title="Прослухати"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomWord(cw.id)}
                              className="p-1.5 rounded-lg bg-white hover:bg-rose-50 text-stone-400 hover:text-rose-600 border border-stone-200 transition"
                              title="Видалити слово"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {learnedWordsList.length > 0 && (
                    <button
                      type="button"
                      onClick={handleStartLearnedQuizFromProfile}
                      className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-xs"
                    >
                      <BrainCircuit className="w-4 h-4" />
                      <span>
                        Тренувати лише вивчені (Тест{dictLevelFilter !== 'ALL' ? ` • ${dictLevelFilter}` : ''})
                      </span>
                    </button>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={dictSearch}
                        onChange={(e) => setDictSearch(e.target.value)}
                        placeholder="Пошук слова або перекладу..."
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div className="flex items-center gap-1 overflow-x-auto">
                      {['ALL', ...LEVELS].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setDictLevelFilter(lvl)}
                          className={`px-3 py-2 rounded-xl text-xs font-extrabold transition shrink-0 ${
                            dictLevelFilter === lvl
                              ? 'bg-[#0F2922] text-white'
                              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                          }`}
                        >
                          {lvl === 'ALL' ? 'Усі' : lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {learnedWordsList.length === 0 ? (
                    <p className="text-xs text-stone-400 bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-8 text-center">
                      Ти ще не додав вивчених слів. Натискай «Знаю» або проходь тести у розділі «Лексика».
                    </p>
                  ) : filteredDictionaryWords.length === 0 ? (
                    <p className="text-xs text-stone-400 bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-8 text-center">
                      За твоїм запитом слів не знайдено.
                    </p>
                  ) : (
                    <div className="divide-y divide-stone-100 border border-[#E6E2D8] rounded-2xl bg-[#F5F3EE]/50">
                      {filteredDictionaryWords.map((w) => (
                        <div key={w.id} className="flex items-center justify-between gap-2 px-4 py-3 text-xs">
                          <div className="min-w-0">
                            <span className="font-extrabold text-stone-900">
                              {w.article ? `${w.article} ` : ''}{w.word}
                            </span>
                            <span className="text-stone-500 ml-1.5">— {w.translation}</span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakGerman(w.word, w.article)}
                              className="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 transition"
                              title="Повторити вимову"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setDailyMixItems([]);
                                setActiveNav('vocabulary');
                                setPracticeAllLearnedMode(false);
                                setPracticeCustomMode(false);
                                setSelectedLevel(w.level);
                                setSelectedCategory(w.category);
                                setReviewLearnedInModule(true);
                                setMode('cards');
                                setCurrentIndex(0);
                                setIsFlipped(false);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-white hover:bg-stone-100 border border-stone-200 text-[10px] font-bold text-stone-700 transition"
                            >
                              Повторити
                            </button>
                            <span className={`px-2 py-0.5 rounded-md border text-[10px] font-extrabold ${(LEVEL_STYLES[w.level] || LEVEL_STYLES.A1).badge}`}>
                              {w.level}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </section>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 5: ДОСЯГНЕННЯ (47 АЧІВОК)                          */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'achievements' && (
            <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-6 shadow-xs space-y-5">
              {nextAchievement ? (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-extrabold text-amber-950">
                      Найближча ачівка: {nextAchievement.icon} {nextAchievement.title}
                    </span>
                    <span className="font-extrabold text-amber-800">
                      {nextAchievement.current} / {nextAchievement.target} ({nextAchievement.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-amber-200 overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${nextAchievement.percent}%` }} />
                  </div>
                  <p className="text-xs text-amber-900">{nextAchievement.desc}</p>
                </div>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center text-xs sm:text-sm font-extrabold text-emerald-900">
                  Усі {userAchievements.length} досягнень відкрито!
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {[
                    { id: 'all', label: `Усі (${userAchievements.length})` },
                    { id: 'unlocked', label: `Відкриті (${unlockedCount})` },
                    { id: 'locked', label: `Закриті (${userAchievements.length - unlockedCount})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAchFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${
                        achFilter === tab.id
                          ? 'bg-[#0F2922] text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowShareModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold transition"
                >
                  <Share2 className="w-3.5 h-3.5" /> Поділитися
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredAchievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left ${
                      ach.unlocked
                        ? 'bg-amber-50/80 border-amber-200 text-stone-900'
                        : 'bg-[#F5F3EE]/70 border-[#E6E2D8] text-stone-400 opacity-75'
                    }`}
                  >
                    <span className="text-2xl shrink-0">{ach.unlocked ? ach.icon : '🔒'}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs sm:text-sm font-extrabold truncate">{ach.title}</div>
                      <div className="text-[11px] leading-snug">{ach.desc}</div>
                      {!ach.unlocked && ach.target > 1 && (
                        <div className="text-[10px] font-bold text-stone-500 mt-1">
                          Прогрес: {ach.current} / {ach.target}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 6: ГРАМАТИКА A1–B2                                 */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'grammar' && (
            <div className="space-y-5">
              {!activeGrammarLesson ? (
                <>
                  <section className="bg-white p-5 rounded-3xl border border-[#E6E2D8] shadow-xs space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-400">Курс граматики німецької</h2>
                        <p className="text-xs text-stone-600 mt-0.5">
                          Структуровані правила + розкривні таблиці + інтерактивна практика та фінальні іспити
                        </p>
                      </div>
                      <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                        Засвоєно: {completedGrammarIds.length} з {GRAMMAR_LESSONS.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5">
                      {LEVELS.map((lvl) => {
                        const active = grammarLevel === lvl;
                        const theme = LEVEL_STYLES[lvl] || LEVEL_STYLES.A1;
                        const countInLvl = GRAMMAR_LESSONS.filter((l) => l.level === lvl).length;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setGrammarLevel(lvl)}
                            className={`relative py-2.5 px-2 rounded-2xl transition flex flex-col items-center justify-center border-2 ${
                              active ? theme.activeBtn : theme.idleBtn
                            }`}
                          >
                            <span className="font-extrabold text-base sm:text-lg leading-tight">{lvl}</span>
                            <span className={`text-[10px] font-bold ${active ? 'opacity-90' : 'opacity-75'}`}>
                              {countInLvl > 0 ? `${countInLvl} тем` : 'Скоро'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  <section className="space-y-3">
                    {levelGrammarLessons.map((lesson) => {
                      const isDone = completedGrammarIds.includes(lesson.id);
                      const isLocked = !lesson.isFree && !isPro;
                      const isFinal = Boolean(lesson.isFinalExam);

                      return (
                        <div
                          key={lesson.id}
                          onClick={() => handleOpenGrammarLesson(lesson)}
                          className={`bg-white border-2 rounded-2xl p-4 sm:p-5 transition cursor-pointer flex items-center justify-between gap-4 ${
                            isDone
                              ? 'border-emerald-300 bg-emerald-50/30 hover:border-emerald-400'
                              : isFinal
                                ? 'border-amber-400 bg-gradient-to-r from-amber-50/80 to-white hover:border-amber-500 shadow-xs'
                                : isLocked
                                  ? 'border-[#E6E2D8] opacity-85 hover:border-amber-300'
                                  : 'border-[#E6E2D8] hover:border-[#0F2922] shadow-2xs'
                          }`}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0 ${
                                isDone
                                  ? 'bg-emerald-700 text-white'
                                  : isFinal
                                    ? 'bg-amber-400 text-stone-950'
                                    : isLocked
                                      ? 'bg-stone-100 text-stone-400'
                                      : 'bg-[#0F2922] text-amber-400'
                              }`}
                            >
                              {isDone ? <Check className="w-5 h-5" /> : isFinal ? '🎓' : lesson.order}
                            </div>

                            <div className="min-w-0 space-y-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-sm sm:text-base font-extrabold text-stone-900">
                                  {lesson.title}
                                </h3>
                                {lesson.isFree ? (
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                                    Безкоштовно
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10px] font-extrabold inline-flex items-center gap-1">
                                    <Crown className="w-2.5 h-2.5" /> PRO
                                  </span>
                                )}
                                {isFinal && (
                                  <span className="px-2 py-0.5 rounded-full bg-[#0F2922] text-amber-300 text-[10px] font-extrabold">
                                    Фінальний іспит
                                  </span>
                                )}
                                {isDone && (
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold">
                                    Засвоєно ✓
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] font-semibold text-stone-400">{lesson.germanTitle}</p>
                              <p className="text-xs text-stone-600 leading-snug">{lesson.goal}</p>
                            </div>
                          </div>

                          <div className="shrink-0">
                            {isLocked ? (
                              <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-stone-100 text-stone-600 text-xs font-bold">
                                <Lock className="w-3.5 h-3.5" /> PRO
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#0F2922] text-white text-xs font-bold">
                                <span>{isDone ? 'Повторити' : isFinal ? 'Скласти іспит' : 'Вчити'}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </section>
                </>
              ) : (
                <section className="bg-white border border-[#E6E2D8] rounded-3xl p-5 sm:p-8 shadow-xs space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
                    <button
                      type="button"
                      onClick={() => setActiveGrammarLesson(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-stone-900 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 transition"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> До списку тем
                    </button>

                    <div className="inline-flex bg-[#F5F3EE] p-1 rounded-xl gap-1">
                      <button
                        type="button"
                        onClick={() => setGrammarStep('rule')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          grammarStep === 'rule' ? 'bg-white text-stone-900 shadow-2xs' : 'text-stone-600'
                        }`}
                      >
                        1. {activeGrammarLesson.isFinalExam ? 'Інструкція' : 'Правило-шпаргалка'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setGrammarStep('practice');
                          setGrammarChecked(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          grammarStep === 'practice' || grammarStep === 'done'
                            ? 'bg-white text-stone-900 shadow-2xs'
                            : 'text-stone-600'
                        }`}
                      >
                        2. Практика ({grammarQueue.length || activeGrammarLesson.exercises.length})
                      </button>
                    </div>
                  </div>

                  {grammarStep === 'rule' && (
                    <div className="space-y-5">
                      <div>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">
                          {activeGrammarLesson.isFinalExam ? `Фінальний іспит • ${activeGrammarLesson.level}` : `Урок ${activeGrammarLesson.order} • ${activeGrammarLesson.level}`}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1.5">
                          {activeGrammarLesson.title}
                        </h2>
                        <p className="text-xs font-semibold text-stone-400">{activeGrammarLesson.germanTitle}</p>
                      </div>

                      <div className="bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-stone-600">
                            {activeGrammarLesson.isFinalExam ? 'Як працює фінальний іспит' : 'Пояснення правила'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowFullRuleBox((prev) => !prev)}
                            className="text-xs font-bold text-amber-700 hover:underline"
                          >
                            {showFullRuleBox ? 'Згорнути текст' : 'Розгорнути повністю'}
                          </button>
                        </div>
                        <p
                          className={`text-xs sm:text-sm text-stone-800 leading-relaxed ${
                            showFullRuleBox ? '' : 'line-clamp-3'
                          }`}
                        >
                          {activeGrammarLesson.ruleSummary}
                        </p>
                      </div>

                      {Array.isArray(activeGrammarLesson.tables) && activeGrammarLesson.tables.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                              Таблиці та розбір по пунктах (натисни, щоб відкрити)
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const allOpen = activeGrammarLesson.tables.every(
                                  (_, i) => openGrammarAccordions[`${activeGrammarLesson.id}_${i}`]
                                );
                                const next = {};
                                activeGrammarLesson.tables.forEach((_, i) => {
                                  next[`${activeGrammarLesson.id}_${i}`] = !allOpen;
                                });
                                setOpenGrammarAccordions(next);
                              }}
                              className="text-xs font-bold text-stone-600 hover:text-stone-900"
                            >
                              Відкрити / закрити всі
                            </button>
                          </div>

                          <div className="space-y-2">
                            {activeGrammarLesson.tables.map((tbl, idx) => {
                              const accKey = `${activeGrammarLesson.id}_${idx}`;
                              const isOpen = Boolean(openGrammarAccordions[accKey]);

                              return (
                                <div
                                  key={accKey}
                                  className="border border-[#E6E2D8] rounded-2xl bg-white overflow-hidden shadow-2xs"
                                >
                                  <button
                                    type="button"
                                    onClick={() => toggleGrammarAccordion(accKey)}
                                    className="w-full px-4 py-3.5 text-left bg-[#F5F3EE]/70 hover:bg-amber-50/70 transition flex items-center justify-between gap-3"
                                  >
                                    <div className="min-w-0">
                                      <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                                        {tbl.title}
                                      </div>
                                      {tbl.subtitle && (
                                        <div className="text-[11px] text-stone-500 mt-0.5">{tbl.subtitle}</div>
                                      )}
                                    </div>
                                    <span className="text-xs font-extrabold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-lg shrink-0">
                                      {isOpen ? 'Згорнути −' : 'Відкрити +'}
                                    </span>
                                  </button>

                                  {isOpen && (
                                    <div className="p-3.5 sm:p-4 space-y-3 border-t border-stone-100">
                                      {Array.isArray(tbl.headers) && Array.isArray(tbl.rows) && (
                                        <div className="overflow-x-auto rounded-xl border border-[#E6E2D8]">
                                          <table className="w-full text-left border-collapse text-xs">
                                            <thead>
                                              <tr className="bg-[#0F2922] text-white">
                                                {tbl.headers.map((h, hIdx) => (
                                                  <th key={hIdx} className="px-3 py-2 font-bold whitespace-nowrap">
                                                    {h}
                                                  </th>
                                                ))}
                                              </tr>
                                            </thead>
                                            <tbody className="divide-y divide-stone-100">
                                              {tbl.rows.map((row, rIdx) => (
                                                <tr key={rIdx} className="odd:bg-white even:bg-[#F5F3EE]/50">
                                                  {row.map((cell, cIdx) => (
                                                    <td
                                                      key={cIdx}
                                                      className={`px-3 py-2 align-top ${
                                                        cIdx === 0 ? 'font-bold text-stone-900' : 'text-stone-700'
                                                      }`}
                                                    >
                                                      {cell}
                                                    </td>
                                                  ))}
                                                </tr>
                                              ))}
                                            </tbody>
                                          </table>
                                        </div>
                                      )}

                                      {tbl.example && (
                                        <div className="flex items-center justify-between gap-2 bg-amber-50/70 border border-amber-200/80 rounded-xl px-3 py-2">
                                          <span className="text-xs text-stone-800 italic">«{tbl.example}»</span>
                                          {!activeGrammarLesson.isFinalExam && (
                                            <button
                                              type="button"
                                              onClick={() => speakGerman(tbl.example)}
                                              className="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 shrink-0"
                                              title="Прослухати приклад"
                                            >
                                              <Volume2 className="w-3.5 h-3.5" />
                                            </button>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {Array.isArray(activeGrammarLesson.visualFormula) && activeGrammarLesson.visualFormula.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                            {activeGrammarLesson.isFinalExam ? 'Умови зарахування' : 'Візуальні формули та приклади'}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {activeGrammarLesson.visualFormula.map((item, idx) => (
                              <div
                                key={idx}
                                className="p-3.5 rounded-2xl border border-amber-200 bg-amber-50/50 space-y-1.5"
                              >
                                <div className="text-[11px] font-extrabold text-amber-900">{item.label}</div>
                                <div className="text-xs font-mono font-bold text-stone-900 bg-white px-2.5 py-1.5 rounded-lg border border-amber-100 whitespace-pre-line">
                                  {item.formula}
                                </div>
                                <div className="flex items-center justify-between gap-2 pt-0.5">
                                  <span className="text-xs text-stone-700 italic">«{item.example}»</span>
                                  {!activeGrammarLesson.isFinalExam && (
                                    <button
                                      type="button"
                                      onClick={() => speakGerman(item.example)}
                                      className="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 shrink-0"
                                      title="Прослухати приклад"
                                    >
                                      <Volume2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="bg-rose-50/80 border border-rose-200 rounded-2xl p-4 space-y-1">
                        <div className="text-xs font-extrabold text-rose-900">
                          ⚠️ Типова пастка для українців
                        </div>
                        <p className="text-xs sm:text-sm text-rose-950 leading-relaxed">
                          {activeGrammarLesson.ukrainianTrap}
                        </p>
                      </div>

                      {activeGrammarLesson.examTip && (
                        <div className="bg-sky-50/80 border border-sky-200 rounded-2xl p-4 space-y-1">
                          <div className="text-xs font-extrabold text-sky-900">
                            🎓 Фокус на іспиті
                          </div>
                          <p className="text-xs sm:text-sm text-sky-950 leading-relaxed">
                            {activeGrammarLesson.examTip}
                          </p>
                        </div>
                      )}

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setGrammarQueue([...activeGrammarLesson.exercises]);
                            setGrammarRemedialTopics([]);
                            setGrammarStep('practice');
                            setGrammarExIndex(0);
                            setGrammarChecked(null);
                            setGrammarBuiltTokens([]);
                            setGrammarAnswerInput('');
                            setGrammarCorrectCount(0);
                          }}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition"
                        >
                          <span>
                            {activeGrammarLesson.isFinalExam
                              ? `Почати фінальний іспит (${activeGrammarLesson.exercises.length} завдань)`
                              : `Зрозуміло, перейти до вправ (${activeGrammarLesson.exercises.length})`}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {grammarStep === 'practice' && currentGrammarExercise && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-stone-500">
                            Завдання <strong className="text-stone-900">{grammarExIndex + 1}</strong> з {grammarQueue.length}
                          </span>
                          {currentGrammarExercise.isRemedial && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                              🔄 Додаткове відпрацювання
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => setGrammarStep('rule')}
                          className="text-xs font-bold text-amber-700 hover:underline"
                        >
                          📖 Підглянути в правило
                        </button>
                      </div>

                      <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                        <div
                          className="h-full bg-emerald-600 rounded-full transition-all"
                          style={{
                            width: `${Math.round(((grammarExIndex + 1) / Math.max(grammarQueue.length, 1)) * 100)}%`,
                          }}
                        />
                      </div>

                      <div className="bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-4 sm:p-5">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-200 text-stone-700 text-[10px] font-extrabold uppercase mb-2">
                          {currentGrammarExercise.type === 'builder'
                            ? 'Конструктор речення'
                            : currentGrammarExercise.type === 'fill'
                              ? 'Впиши форму'
                              : 'Обери варіант'}
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-stone-900 leading-snug">
                          {currentGrammarExercise.prompt}
                        </h3>
                      </div>

                      {currentGrammarExercise.type === 'choice' && (
                        <div className="space-y-2.5">
                          {currentGrammarExercise.options.map((opt, idx) => {
                            const isSelected = grammarChecked?.userAnswer === opt;
                            const isRight = opt === currentGrammarExercise.answer;
                            let style = 'bg-white border-stone-200 hover:border-stone-400 text-stone-800';
                            if (grammarChecked) {
                              if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                              else if (isSelected) style = 'bg-rose-50 border-rose-500 text-rose-950';
                              else style = 'bg-stone-50 border-stone-200 opacity-50';
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={Boolean(grammarChecked)}
                                onClick={() => handleCheckGrammarExercise(opt)}
                                className={`w-full p-4 rounded-2xl border-2 text-left text-sm transition flex items-center justify-between ${style}`}
                              >
                                <span>{opt}</span>
                                {grammarChecked && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                                {grammarChecked && isSelected && !isRight && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {currentGrammarExercise.type === 'builder' && (
                        <div className="space-y-4">
                          <div className="min-h-[64px] p-3.5 rounded-2xl border-2 border-dashed border-stone-300 bg-[#F5F3EE] flex flex-wrap items-center gap-2">
                            {grammarBuiltTokens.length === 0 ? (
                              <span className="text-xs text-stone-400">Натискай на слова нижче, щоб зібрати речення...</span>
                            ) : (
                              grammarBuiltTokens.map((tok) => (
                                <button
                                  key={tok.id}
                                  type="button"
                                  disabled={Boolean(grammarChecked)}
                                  onClick={() =>
                                    setGrammarBuiltTokens((prev) => prev.filter((item) => item.id !== tok.id))
                                  }
                                  className="px-3.5 py-2 rounded-xl bg-[#0F2922] text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-emerald-950 transition"
                                >
                                  {tok.text}
                                </button>
                              ))
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {shuffledBuilderTokens.map((tok) => {
                              const used = grammarBuiltTokens.some((item) => item.id === tok.id);
                              return (
                                <button
                                  key={tok.id}
                                  type="button"
                                  disabled={used || Boolean(grammarChecked)}
                                  onClick={() => setGrammarBuiltTokens((prev) => [...prev, tok])}
                                  className={`px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold transition ${
                                    used
                                      ? 'bg-stone-100 border-stone-200 text-stone-300 cursor-not-allowed'
                                      : 'bg-white border-stone-300 hover:border-amber-400 text-stone-800 shadow-2xs'
                                  }`}
                                >
                                  {tok.text}
                                </button>
                              );
                            })}
                          </div>

                          {!grammarChecked && (
                            <div className="flex items-center gap-2.5 pt-1">
                              <button
                                type="button"
                                onClick={() => setGrammarBuiltTokens([])}
                                disabled={grammarBuiltTokens.length === 0}
                                className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-600 disabled:opacity-40"
                              >
                                Очистити
                              </button>
                              <button
                                type="button"
                                disabled={grammarBuiltTokens.length === 0}
                                onClick={() => handleCheckGrammarExercise()}
                                className="flex-1 py-3 px-5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 disabled:opacity-40 text-white font-bold text-sm transition"
                              >
                                Перевірити речення
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {currentGrammarExercise.type === 'fill' && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleCheckGrammarExercise();
                          }}
                          className="space-y-3"
                        >
                          <input
                            ref={grammarInputRef}
                            type="text"
                            autoComplete="off"
                            autoCorrect="off"
                            spellCheck="false"
                            disabled={Boolean(grammarChecked)}
                            value={grammarAnswerInput}
                            onChange={(e) => setGrammarAnswerInput(e.target.value)}
                            placeholder={currentGrammarExercise.placeholder || 'Введи відповідь...'}
                            className="w-full px-4 py-3.5 rounded-2xl border-2 border-stone-200 focus:border-amber-400 focus:outline-none text-base font-bold text-stone-900 bg-[#F5F3EE]"
                          />

                          {!grammarChecked && (
                            <>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] text-stone-400 mr-1">Умлаути:</span>
                                {UMLAUT_CHARS.map((char) => (
                                  <button
                                    key={char}
                                    type="button"
                                    onClick={() => handleInsertGrammarUmlaut(char)}
                                    className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-amber-100 border border-stone-200 text-sm font-bold text-stone-700"
                                  >
                                    {char}
                                  </button>
                                ))}
                              </div>
                              <button
                                type="submit"
                                disabled={!grammarAnswerInput.trim()}
                                className="w-full py-3 px-5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 disabled:opacity-40 text-white font-bold text-sm transition"
                              >
                                Перевірити відповідь
                              </button>
                            </>
                          )}
                        </form>
                      )}

                      {grammarChecked && (
                        <div
                          className={`p-4 rounded-2xl border-2 space-y-2.5 ${
                            grammarChecked.isCorrect
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                              : 'bg-rose-50 border-rose-400 text-rose-950'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 font-extrabold text-sm">
                              {grammarChecked.isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                                  <span>Правильно! +10 XP • +10 🪙</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                                  <span>Правильна відповідь: «{currentGrammarExercise.answer}»</span>
                                </>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => speakGerman(currentGrammarExercise.answer)}
                              className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-stone-700"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>

                          {!grammarChecked.isCorrect && currentGrammarExercise.sourceLessonId && !currentGrammarExercise.isRemedial && (
                            <div className="text-xs font-bold text-amber-900 bg-amber-100/90 px-3 py-2 rounded-xl">
                              🔄 Додано 2 додаткові вправи з теми «{currentGrammarExercise.topicTag}» у кінець цього іспиту!
                            </div>
                          )}

                          <p className="text-xs leading-relaxed bg-white/80 p-3 rounded-xl text-stone-800">
                            💡 <strong>Пояснення:</strong> {currentGrammarExercise.explanation}
                          </p>

                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              onClick={handleNextGrammarExercise}
                              className="bg-[#0F2922] hover:bg-emerald-950 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2"
                            >
                              <span>
                                {grammarExIndex + 1 < grammarQueue.length
                                  ? 'Наступне завдання'
                                  : 'Завершити урок'}
                              </span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {grammarStep === 'done' && (
                    <div className="text-center py-6 space-y-4">
                      <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-3xl">
                        🏆
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-2xl font-extrabold text-stone-900">
                          {activeGrammarLesson.isFinalExam ? 'Фінальний іспит завершено' : 'Урок завершено'}: {grammarCorrectCount} з {grammarQueue.length}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                          {Math.round((grammarCorrectCount / Math.max(grammarQueue.length, 1)) * 100) >= 70
                            ? 'Тему зараховано як засвоєну! Рухайся до наступної теми або закріпи слова у розділі «Лексика».'
                            : 'Щоб отримати позначку «Засвоєно ✓», потрібно набрати від 70% правильних відповідей. Переглянь правило ще раз і спробуй знову!'}
                        </p>
                      </div>

                      {grammarRemedialTopics.length > 0 && (
                        <div className="max-w-md mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-4 text-left space-y-1.5">
                          <div className="text-xs font-extrabold text-amber-950">
                            🔄 Теми, які ти додатково закріпив під час іспиту ({grammarRemedialTopics.length}):
                          </div>
                          <ul className="text-xs text-amber-900 list-disc pl-4 space-y-0.5">
                            {grammarRemedialTopics.map((topic, idx) => (
                              <li key={idx}>{topic}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setGrammarQueue([...activeGrammarLesson.exercises]);
                            setGrammarRemedialTopics([]);
                            setGrammarStep('practice');
                            setGrammarExIndex(0);
                            setGrammarChecked(null);
                            setGrammarBuiltTokens([]);
                            setGrammarAnswerInput('');
                            setGrammarCorrectCount(0);
                          }}
                          className="px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-700 hover:bg-stone-50"
                        >
                          Пройти вправи ще раз
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveGrammarLesson(null)}
                          className="px-5 py-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white text-xs sm:text-sm font-bold"
                        >
                          До списку тем граматики
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* РОЗДІЛ 7: ЛЕКСИКА (КАРТКИ, ТЕСТ, ПРАВОПИС)                */}
          {/* ========================================================= */}
          {dailyMixItems.length === 0 && activeNav === 'vocabulary' && (
            <div className="space-y-5">
              <section className="bg-white p-4 sm:p-5 rounded-3xl border border-[#E6E2D8] shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-400">1. Обери свій рівень</h2>
                    <a
                      href={LEVEL_TEST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 px-3 py-1 rounded-full text-xs font-extrabold transition"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Визначити рівень</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <span className="text-xs text-stone-500 font-medium">Статус: <strong className="text-stone-900">{getRank()}</strong></span>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {LEVELS.map((lvl) => {
                    const active = !practiceAllLearnedMode && !practiceCustomMode && !mistakeOnlyWords && selectedLevel === lvl;
                    const theme = LEVEL_STYLES[lvl] || LEVEL_STYLES.A1;
                    return (
                      <button
                        key={lvl}
                        onClick={() => handleSelectModule(lvl, selectedCategory)}
                        className={`relative py-2.5 px-2 rounded-2xl transition flex flex-col items-center justify-center border-2 ${
                          active ? theme.activeBtn : theme.idleBtn
                        }`}
                      >
                        <span className="font-extrabold text-base sm:text-lg leading-tight">{lvl}</span>
                        <span className={`text-[10px] font-bold ${active ? 'opacity-90' : 'opacity-75'}`}>
                          {theme.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-400 mb-2.5">2. Обери ціль та категорію</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {CATEGORIES.map((cat) => {
                      const active = !practiceAllLearnedMode && !practiceCustomMode && !mistakeOnlyWords && selectedCategory === cat.id;
                      const catWordsCount = vocabulary.filter((w) => w.level === selectedLevel && w.category === cat.id).length;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => handleSelectModule(selectedLevel, cat.id)}
                          className={`p-3 rounded-2xl border-2 text-left transition flex items-center justify-between ${
                            active ? activeLevelTheme.activeCat : 'bg-white border-[#E6E2D8] text-stone-600 hover:bg-[#F5F3EE]/60'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{cat.icon}</span>
                            <div>
                              <div className="font-extrabold text-sm">{cat.label}</div>
                              <div className="text-[11px] text-stone-400">
                                {!isPro
                                  ? `Перші ${FREE_WORDS_LIMIT} слів безкоштовно`
                                  : `Рівень ${selectedLevel} (${catWordsCount} сл.)`}
                              </div>
                            </div>
                          </div>
                          {active && <CheckCircle2 className={`w-4 h-4 shrink-0 ${activeLevelTheme.checkColor}`} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex flex-wrap bg-white border border-[#E6E2D8] p-1 rounded-2xl gap-1 shadow-2xs">
                    <button
                      onClick={() => handleModeChange('cards')}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                        mode === 'cards' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" /> Картки
                    </button>
                    <button
                      onClick={() => handleModeChange('quiz')}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                        mode === 'quiz' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <BrainCircuit className="w-4 h-4" /> Тест (+20)
                    </button>
                    <button
                      onClick={() => handleModeChange('spelling')}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition ${
                        mode === 'spelling' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Keyboard className="w-4 h-4" /> Правопис (+25)
                    </button>
                  </div>

                  {(reviewLearnedInModule || practiceAllLearnedMode || practiceCustomMode || mistakeOnlyWords) && (
                    <button
                      type="button"
                      onClick={() => {
                        setReviewLearnedInModule(false);
                        setPracticeAllLearnedMode(false);
                        setPracticeCustomMode(false);
                        setMistakeOnlyWords(null);
                        setSessionResults([]);
                        setShowSessionSummary(false);
                        setCurrentIndex(0);
                        setIsFlipped(false);
                      }}
                      className="px-3 py-2 rounded-xl bg-amber-100 text-amber-950 text-xs font-extrabold hover:bg-amber-200 transition"
                    >
                      Повернутися до нових слів
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-stone-500">
                  {loading && <Loader2 className="w-4 h-4 animate-spin text-amber-600" />}
                  {filteredWords.length > 0 ? (
                    <span>
                      {mistakeOnlyWords
                        ? 'Робота над помилками: '
                        : practiceCustomMode
                          ? 'Мій словник: '
                          : practiceAllLearnedMode
                            ? `Тренування словника${practiceLevelFilter !== 'ALL' ? ` (${practiceLevelFilter})` : ''}: `
                            : reviewLearnedInModule
                              ? 'Повторення: слово '
                              : 'Слово '}
                      <strong className="text-stone-900">{currentIndex + 1}</strong> з {filteredWords.length}
                      {hasMoreWordsInPro && (
                        <button onClick={() => setShowPaywall(true)} className="ml-1.5 text-amber-700 font-extrabold hover:underline">
                          (усього {allCategoryWords.length} у PRO)
                        </button>
                      )}
                    </span>
                  ) : (
                    <span>Нових слів у доступі: <strong className="text-stone-900">0</strong></span>
                  )}

                  {(mode === 'quiz' || mode === 'spelling') && sessionResults.length > 0 && !showSessionSummary && (
                    <button
                      type="button"
                      onClick={() => setShowSessionSummary(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F2922] hover:bg-emerald-950 text-white text-xs font-bold transition"
                    >
                      <ClipboardList className="w-3.5 h-3.5 text-amber-400" />
                      <span>Розбір ({sessionResults.length})</span>
                    </button>
                  )}
                </div>
              </div>

              {showSessionSummary && (mode === 'quiz' || mode === 'spelling') && (
                <section className="bg-white border-2 border-[#0F2922] rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 text-xs font-extrabold">
                        <ClipboardList className="w-3.5 h-3.5" /> Підсумок тренування
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 mt-1">
                        Результат: {sessionCorrectCount} з {sessionResults.length} ({sessionAccuracy}%)
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-center">
                      <div className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
                        <div className="text-sm font-extrabold text-emerald-700">{sessionCorrectCount}</div>
                        <div className="text-[10px] font-bold text-emerald-600 uppercase">Вірно</div>
                      </div>
                      <div className="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200">
                        <div className="text-sm font-extrabold text-rose-700">{sessionWrongList.length}</div>
                        <div className="text-[10px] font-bold text-rose-600 uppercase">Помилки</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 space-y-1">
                    <div className="text-xs font-extrabold text-amber-950 uppercase tracking-wider">💡 На що звернути увагу далі</div>
                    <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">{buildSessionAdvice(sessionResults)}</p>
                  </div>

                  {sessionWrongList.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                        Слова, де були помилки ({sessionWrongList.length}):
                      </h4>
                      <div className="divide-y divide-stone-100 border border-[#E6E2D8] rounded-2xl bg-[#F5F3EE]/60">
                        {sessionWrongList.map((item, idx) => (
                          <div key={idx} className="p-3.5 flex items-center justify-between gap-3 text-xs">
                            <div className="space-y-0.5 min-w-0">
                              <div className="font-extrabold text-stone-900">
                                {item.wordObj.article ? `${item.wordObj.article} ` : ''}{item.wordObj.word}
                                <span className="font-normal text-stone-500 ml-1.5">— {item.wordObj.translation}</span>
                              </div>
                              <div className="text-[11px] text-rose-600">
                                Твоя відповідь: <strong>«{item.userAnswerText}»</strong>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakGerman(item.wordObj.word, item.wordObj.article)}
                              className="p-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 shrink-0 transition"
                              title="Прослухати правильну вимову"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                    {sessionWrongList.length > 0 && (
                      <button
                        type="button"
                        onClick={handlePracticeMistakesOnly}
                        className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm transition"
                      >
                        Відпрацювати лише помилки ({sessionWrongList.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setMistakeOnlyWords(null);
                        setSessionResults([]);
                        setShowSessionSummary(false);
                        setCurrentIndex(0);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white font-bold text-xs sm:text-sm transition"
                    >
                      Продовжити навчання
                    </button>
                  </div>
                </section>
              )}

              {!showSessionSummary && !currentWord && (
                <section className="bg-white border border-[#E6E2D8] rounded-3xl p-8 text-center space-y-4 shadow-xs">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-extrabold text-stone-900">
                      {hasMoreWordsInPro
                        ? 'Ознайомчі 5 слів цієї категорії пройдено!'
                        : 'Усі слова цієї категорії вже вивчені!'}
                    </h3>
                    <p className="text-sm text-stone-600 max-w-md mx-auto">
                      {hasMoreWordsInPro
                        ? `Ти вже вивчив усі 5 безкоштовних слів у цій категорії (загалом доступно 60 безкоштовних слів по всіх рівнях і категоріях). Відкрий PRO, щоб отримати доступ до всіх ${allCategoryWords.length} слів категорії.`
                        : 'Вивчені слова вже збережені у твоєму кабінеті. Можеш повторити їх тут або перейти до граматики.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {hasMoreWordsInPro && (
                      <button
                        type="button"
                        onClick={() => { setProCheckMsg(''); setShowPaywall(true); }}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 text-white font-bold text-xs sm:text-sm transition"
                      >
                        <Crown className="w-4 h-4 text-amber-400" /> Відкрити всі слова PRO
                      </button>
                    )}
                    {learnedCategoryWords.length > 0 && (
                      <button
                        type="button"
                        onClick={() => { setReviewLearnedInModule(true); setCurrentIndex(0); setIsFlipped(false); }}
                        className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs sm:text-sm transition"
                      >
                        Повторити вивчені ({learnedCategoryWords.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigateToSection('grammar')}
                      className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm transition"
                    >
                      Перейти до граматики →
                    </button>
                  </div>
                </section>
              )}

              {!showSessionSummary && currentWord && mode === 'cards' && (
                <section className="space-y-4">
                  <div
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="bg-white border-2 border-[#E6E2D8] hover:border-amber-400 rounded-3xl p-6 sm:p-10 min-h-[300px] flex flex-col justify-between cursor-pointer transition shadow-xs relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${(LEVEL_STYLES[currentWord.level] || LEVEL_STYLES.A1).badge}`}>
                        {currentWord.level === 'OWN' ? 'Мій словник' : `${currentWord.level} • ${CATEGORIES.find((c) => c.id === currentWord.category)?.label}`}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          speakGerman(currentWord.word, currentWord.article);
                        }}
                        className={`p-3 rounded-full transition ${
                          isSpeaking ? 'bg-amber-500 text-white scale-105' : 'bg-amber-100 hover:bg-amber-200 text-amber-900'
                        }`}
                        title="Прослухати вимову"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-center my-6 space-y-3">
                      {currentWord.article && (
                        <span className={`inline-block px-3 py-0.5 rounded-lg text-sm font-bold border ${getArticleColor(currentWord.article)}`}>
                          {currentWord.article}
                        </span>
                      )}
                      <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-stone-900">{currentWord.word}</h3>
                      {currentWord.plural && <p className="text-sm text-stone-400">Множина: {currentWord.plural}</p>}

                      {isFlipped ? (
                        <div className="pt-6 mt-6 border-t border-stone-100 space-y-3">
                          <p className="text-2xl font-bold text-amber-700">{currentWord.translation}</p>
                          {currentWord.example && (
                            <div className="bg-[#F5F3EE] p-4 rounded-2xl max-w-lg mx-auto text-left space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-semibold text-stone-800">«{currentWord.example}»</p>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speakGerman(currentWord.example);
                                  }}
                                  className="text-stone-400 hover:text-amber-700 p-1"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </div>
                              {currentWord.exampleUa && <p className="text-xs text-stone-500">{currentWord.exampleUa}</p>}
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-xs text-stone-400 pt-6">Натисни на картку, щоб побачити переклад і приклад</p>
                      )}
                    </div>

                    <div className="flex justify-center">
                      {isCurrentLearned && !practiceCustomMode && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Вивчено
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button onClick={goToNextWord} className="flex-1 py-3.5 px-4 rounded-2xl border border-stone-300 bg-white hover:bg-stone-50 font-bold text-stone-700 transition flex items-center justify-center gap-2">
                      <RotateCcw className="w-4 h-4" /> Повторити пізніше
                    </button>
                    <button onClick={handleMarkLearned} className="flex-1 py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold transition flex items-center justify-center gap-2 shadow-xs">
                      <span>{isCurrentLearned || practiceCustomMode ? 'Закріпити (+5 🪙)' : 'Знаю (+15 🪙)'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </section>
              )}

              {!showSessionSummary && currentWord && mode === 'quiz' && (
                <section className="bg-white border border-[#E6E2D8] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${(LEVEL_STYLES[currentWord.level] || LEVEL_STYLES.A1).badge}`}>
                      {currentWord.level === 'OWN' ? 'Мій словник' : currentWord.level} • Обери переклад
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRequestCatHint}
                        disabled={Boolean(activeHint)}
                        className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1.5 rounded-full hover:bg-amber-200 disabled:opacity-50"
                      >
                        <Lightbulb className="w-3.5 h-3.5" /> {hintCost === 0 ? 'Підказка (0 🪙)' : `Підказка (${hintCost} 🪙)`}
                      </button>
                      <button onClick={() => speakGerman(currentWord.word, currentWord.article)} className="flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full hover:bg-amber-100">
                        <Volume2 className="w-4 h-4" /> Озвучити
                      </button>
                    </div>
                  </div>

                  {activeHint && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5 text-xs text-amber-950 font-medium flex items-center gap-2">
                      <span>{catStageInfo.current.emoji}</span>
                      <span>{activeHint}</span>
                    </div>
                  )}

                  <div className="text-center py-4">
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                      {currentWord.article && <span className="text-stone-400 font-semibold mr-2">{currentWord.article}</span>}
                      {currentWord.word}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {quizOptions.map((option) => {
                      const isSelected = quizAnswer === option.id;
                      const isCorrect = option.id === currentWord.id;
                      let btnStyle = 'bg-[#F5F3EE]/70 border-[#E6E2D8] hover:border-stone-400 text-stone-800';
                      if (quizAnswer) {
                        if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                        else if (isSelected) btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                        else btnStyle = 'bg-stone-50 border-stone-200 opacity-50';
                      }
                      return (
                        <button key={option.id} onClick={() => handleQuizChoice(option)} className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between ${btnStyle}`}>
                          <span>{option.translation}</span>
                          {quizAnswer && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                          {quizAnswer && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {quizAnswer && (
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setShowSessionSummary(true)}
                        className="text-xs font-bold text-stone-600 hover:text-stone-900 underline"
                      >
                        Завершити й переглянути розбір
                      </button>
                      <button onClick={goToNextWord} className="bg-[#0F2922] hover:bg-emerald-950 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                        {currentIndex + 1 >= filteredWords.length ? 'Завершити і розібрати' : 'Наступне слово'} <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </section>
              )}

              {!showSessionSummary && currentWord && mode === 'spelling' && (
                <section className="bg-white border border-[#E6E2D8] rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                      {currentNeedsArticle ? 'Обери артикль і напиши слово німецькою' : 'Напиши слово німецькою'}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleRequestCatHint}
                        disabled={Boolean(activeHint) || Boolean(spellingResult)}
                        className="flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1.5 rounded-full hover:bg-amber-200 disabled:opacity-50"
                      >
                        <Lightbulb className="w-3.5 h-3.5" /> {hintCost === 0 ? 'Підказка (0 🪙)' : `Підказка (${hintCost} 🪙)`}
                      </button>
                      <button
                        type="button"
                        onClick={() => speakGerman(currentWord.word, currentWord.article)}
                        className="flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-full hover:bg-amber-100"
                      >
                        <Volume2 className="w-4 h-4" /> Озвучити
                      </button>
                    </div>
                  </div>

                  {activeHint && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5 text-xs text-amber-950 font-medium flex items-center gap-2 max-w-lg mx-auto">
                      <span>{catStageInfo.current.emoji}</span>
                      <span>{activeHint}</span>
                    </div>
                  )}

                  <div className="text-center py-3 space-y-1.5">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${(LEVEL_STYLES[currentWord.level] || LEVEL_STYLES.A1).badge}`}>
                      {currentWord.level === 'OWN' ? 'Мій словник' : `${currentWord.level} • ${CATEGORIES.find((c) => c.id === currentWord.category)?.label}`}
                    </span>
                    <h3 className="text-2xl sm:text-4xl font-extrabold text-stone-900">{currentWord.translation}</h3>
                    <p className="text-xs text-stone-400">Іменники пиши з великої літери (напр. Kumpel)</p>
                  </div>

                  <form onSubmit={handleSpellingSubmit} className="space-y-4 max-w-lg mx-auto">
                    {currentNeedsArticle && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-extrabold text-stone-500 uppercase tracking-wider">1. Артикль</label>
                        <div className="grid grid-cols-3 gap-2.5">
                          {ARTICLES.map((art) => {
                            const isSelected = selectedArticle === art;
                            return (
                              <button
                                key={art}
                                type="button"
                                disabled={Boolean(spellingResult)}
                                onClick={() => setSelectedArticle(art)}
                                className={`py-2.5 rounded-xl border-2 font-extrabold text-sm transition ${getArticleSelectStyle(art, isSelected)}`}
                              >
                                {art}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label className="block text-xs font-extrabold text-stone-500 uppercase tracking-wider">
                        {currentNeedsArticle ? '2. Німецьке слово' : 'Німецьке слово'}
                      </label>
                      <input
                        ref={spellingInputRef}
                        type="text"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck="false"
                        disabled={Boolean(spellingResult)}
                        value={spellingInput}
                        onChange={(e) => setSpellingInput(e.target.value)}
                        placeholder="Введи слово німецькою..."
                        className="w-full px-4 py-3.5 rounded-2xl border-2 border-stone-200 focus:border-amber-400 focus:outline-none text-base sm:text-lg font-bold text-stone-900 bg-[#F5F3EE]/60"
                      />

                      {!spellingResult && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-[11px] text-stone-400 mr-1">Умлаути:</span>
                          {UMLAUT_CHARS.map((char) => (
                            <button
                              key={char}
                              type="button"
                              onClick={() => handleInsertUmlaut(char)}
                              className="w-8 h-8 rounded-lg bg-stone-100 hover:bg-amber-100 hover:text-amber-900 border border-stone-200 text-sm font-bold text-stone-700 transition"
                            >
                              {char}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {!spellingResult ? (
                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={goToNextWord}
                          className="py-3 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs sm:text-sm font-bold text-stone-600 transition"
                        >
                          Пропустити
                        </button>
                        <button
                          type="submit"
                          disabled={(currentNeedsArticle && !selectedArticle) || !spellingInput.trim()}
                          className="flex-1 py-3 px-5 rounded-xl bg-[#0F2922] hover:bg-emerald-950 disabled:opacity-40 text-white font-extrabold text-sm transition shadow-xs"
                        >
                          Перевірити відповідь
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`p-4 rounded-2xl border-2 space-y-2.5 ${
                          spellingResult.allOk
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                            : 'bg-rose-50 border-rose-400 text-rose-950'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base">
                            {spellingResult.allOk ? (
                              <>
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                                <span>Ідеально! +25 XP • +25 🪙</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                                <span>Є помилка — перевір написання</span>
                              </>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakGerman(currentWord.word, currentWord.article)}
                            className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-stone-700"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        {!spellingResult.allOk && (
                          <div className="text-xs space-y-1">
                            {currentNeedsArticle && !spellingResult.articleOk && (
                              <p>
                                Артикль: ти обрав <strong>{selectedArticle}</strong>, правильно — <strong>{currentWord.article}</strong>.
                              </p>
                            )}
                            {!spellingResult.wordOk && (
                              <p>
                                Слово: ти написав <strong>«{spellingInput.trim()}»</strong>, правильно — <strong>«{currentWord.word}»</strong> (зверни увагу на велику літеру).
                              </p>
                            )}
                          </div>
                        )}

                        <div className="bg-white/80 p-3 rounded-xl text-xs space-y-1">
                          <div className="font-bold text-stone-900">
                            {currentWord.article ? `${currentWord.article} ` : ''}{currentWord.word}
                            {currentWord.plural ? ` (${currentWord.plural})` : ''} — {currentWord.translation}
                          </div>
                          {currentWord.example && (
                            <div className="text-stone-600 pt-0.5">
                              «{currentWord.example}» — <span className="text-stone-500">{currentWord.exampleUa}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setShowSessionSummary(true)}
                            className="text-xs font-bold text-stone-700 hover:text-stone-900 underline"
                          >
                            Розбір помилок ({sessionResults.length})
                          </button>
                          <button
                            type="button"
                            onClick={goToNextWord}
                            className="bg-[#0F2922] hover:bg-emerald-950 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2"
                          >
                            {currentIndex + 1 >= filteredWords.length ? 'Завершити і розібрати' : 'Наступне слово'} <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                </section>
              )}
            </div>
          )}

          {/* Футер всередині робочої зони */}
          <footer className="pt-8 border-t border-[#E6E2D8] text-xs text-stone-500 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>© {new Date().getFullYear()} <strong>deutsch mit Dmytro</strong></div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button onClick={() => setLegalModal('privacy')} className="hover:text-stone-900 underline">Політика конфіденційності</button>
              <button onClick={() => setLegalModal('offer')} className="hover:text-stone-900 underline">Публічна оферта</button>
              <a href="mailto:sirobabadima9@gmail.com" className="hover:text-stone-900">Підтримка</a>
            </div>
          </footer>
        </main>
      </div>

      {/* НИЖНЯ НАВІГАЦІЯ ДЛЯ МОБІЛЬНОГО / ПЛАНШЕТА */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E6E2D8] px-1 py-1.5 grid grid-cols-7 gap-0.5 shadow-lg">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateToSection(item.id)}
              className={`relative py-1.5 px-0.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${
                isActive ? 'bg-[#0F2922] text-white' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {item.errorCount > 0 && (
                <span className="absolute -top-1 right-1 px-1 min-w-[14px] h-3.5 rounded-full bg-rose-600 text-white text-[9px] font-black flex items-center justify-center">
                  {item.errorCount}
                </span>
              )}
              {item.emoji ? (
                <span className="text-base leading-none">{item.emoji}</span>
              ) : (
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : item.id === 'errors' && item.errorCount > 0 ? 'text-rose-600' : ''}`} />
              )}
              <span className="text-[9px] font-extrabold truncate max-w-full">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>

      {/* ПЛАВАЮЧИЙ ШІ-ПОМІЧНИК */}
      <div className="fixed bottom-20 lg:bottom-5 right-4 z-40 flex flex-col items-end">
        {showAiChat && (
          <div className="mb-3 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-3xl border border-[#E6E2D8] shadow-2xl overflow-hidden flex flex-col max-h-[68vh]">
            <div className="px-4 py-3 bg-[#0F2922] text-white flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-base shrink-0">
                  {catStageInfo.current.emoji}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate flex items-center gap-1.5">
                    <span>ШІ-помічник курсу</span>
                    <span className="px-1.5 py-0.2 rounded bg-amber-400 text-stone-950 text-[9px] font-black">AI</span>
                  </div>
                  <div className="text-[10px] text-emerald-200/80 truncate">
                    {isTestActiveNow
                      ? 'Режим тесту: поточне слово захищено'
                      : isPro
                        ? 'PRO: безлімітні запитання'
                        : `Залишилось сьогодні: ${Math.max(0, FREE_DAILY_AI_LIMIT - aiUsageToday)}/${FREE_DAILY_AI_LIMIT}`}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAiChat(false)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-emerald-200 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 overflow-y-auto flex-1 space-y-2.5 bg-[#F5F3EE]/70 text-xs">
              {aiMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#0F2922] text-white rounded-br-sm'
                        : 'bg-white border border-[#E6E2D8] text-stone-800 rounded-bl-sm shadow-2xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[#E6E2D8] text-stone-500 px-3.5 py-2 rounded-2xl rounded-bl-sm inline-flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />
                    <span>Думаю...</span>
                  </div>
                </div>
              )}
              <div ref={aiChatEndRef} />
            </div>

            {aiMessages.length <= 2 && (
              <div className="px-3 py-2 bg-white border-t border-stone-100 flex flex-wrap gap-1.5 shrink-0">
                {QUICK_AI_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSendAiQuestion(q)}
                    disabled={aiLoading}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200 font-medium transition text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAiQuestion();
              }}
              className="p-2.5 bg-white border-t border-[#E6E2D8] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                maxLength={300}
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={isTestActiveNow ? 'Запитай про синоніми чи курс...' : 'Запитай про слово або курс...'}
                className="flex-1 px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={aiLoading || !aiInput.trim()}
                className="p-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-stone-950 transition shrink-0"
                title="Надіслати"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowAiChat((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#0F2922] hover:bg-emerald-950 text-white text-xs sm:text-sm font-extrabold shadow-lg border border-emerald-800 transition hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 text-amber-400" />
          <span>{showAiChat ? 'Згорнути ШІ' : 'Запитати ШІ'}</span>
        </button>
      </div>

      {/* МОДАЛКА АВТОРИЗАЦІЇ */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative space-y-5 border border-[#E6E2D8]">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 text-stone-600"><X className="w-4 h-4" /></button>

            {(authMode === 'login' || authMode === 'register') && (
              <div className="inline-flex bg-[#F5F3EE] p-1 rounded-xl w-full">
                <button type="button" onClick={() => openAuth('login')} className={`flex-1 py-2 rounded-lg text-xs font-extrabold ${authMode === 'login' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-500'}`}>Вхід</button>
                <button type="button" onClick={() => openAuth('register')} className={`flex-1 py-2 rounded-lg text-xs font-extrabold ${authMode === 'register' ? 'bg-[#0F2922] text-white shadow-xs' : 'text-stone-500'}`}>Реєстрація</button>
              </div>
            )}

            <h3 className="text-2xl font-extrabold text-stone-900">
              {authMode === 'login' && 'З поверненням!'}
              {authMode === 'register' && 'Створити акаунт'}
              {authMode === 'forgot' && 'Відновлення пароля'}
              {authMode === 'update_password' && 'Новий пароль'}
            </h3>

            {authMessage ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-2">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 mx-auto" />
                <p className="text-xs text-emerald-900">{authMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                {authMode !== 'update_password' && (
                  <input type="email" required value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} placeholder="Електронна пошта" className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm" />
                )}

                {(authMode === 'login' || authMode === 'register') && (
                  <div className="space-y-1">
                    <input type="password" required minLength={6} value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} placeholder="Пароль (мінімум 6 символів)" className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm" />
                    {authMode === 'login' && (
                      <div className="text-right">
                        <button type="button" onClick={() => openAuth('forgot')} className="text-xs font-bold text-amber-700 hover:underline">Забули пароль?</button>
                      </div>
                    )}
                  </div>
                )}

                {authMode === 'update_password' && (
                  <input type="password" required minLength={6} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Новий пароль (мінімум 6 символів)" className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm" />
                )}

                {authMode === 'register' && (
                  <label className="flex items-start gap-2.5 text-xs text-stone-600 cursor-pointer">
                    <input type="checkbox" checked={agreedTerms} onChange={(e) => setAgreedTerms(e.target.checked)} className="mt-0.5 rounded" />
                    <span>
                      Погоджуюся з <button type="button" onClick={() => setLegalModal('privacy')} className="text-amber-700 underline font-semibold">Політикою конфіденційності</button> та <button type="button" onClick={() => setLegalModal('offer')} className="text-amber-700 underline font-semibold">Публічною офертою</button>.
                    </span>
                  </label>
                )}

                {authError && <p className="text-xs font-semibold text-rose-600">{authError}</p>}

                <button type="submit" disabled={authLoading} className="w-full py-3.5 rounded-2xl bg-[#0F2922] hover:bg-emerald-950 text-white font-extrabold text-sm flex items-center justify-center gap-2">
                  {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {authMode === 'login' && 'Увійти'}
                    {authMode === 'register' && 'Зареєструватися'}
                    {authMode === 'forgot' && 'Відновити пароль'}
                    {authMode === 'update_password' && 'Зберегти пароль'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ЮРИДИЧНА МОДАЛКА */}
      {legalModal && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-[#E6E2D8]">
            <div className="p-5 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                {legalModal === 'privacy' ? <ShieldCheck className="w-5 h-5 text-emerald-700" /> : <FileText className="w-5 h-5 text-amber-600" />}
                <h3 className="font-extrabold text-lg">{legalModal === 'privacy' ? 'Політика конфіденційності' : 'Публічна оферта'}</h3>
              </div>
              <button onClick={() => setLegalModal(null)} className="p-2 rounded-full bg-stone-100"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 overflow-y-auto space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
              {(legalModal === 'privacy' ? PRIVACY_TEXT : OFFER_TEXT).map((item, idx) => (
                <p key={idx}><strong>{item.title}.</strong> {item.body}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛКА PAYWALL (ОПЛАТА PRO) */}
      {showPaywall && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-5 max-h-[92vh] overflow-y-auto border border-[#E6E2D8]">
            <button onClick={() => setShowPaywall(false)} className="absolute top-5 right-5 p-2 rounded-full bg-stone-100"><X className="w-4 h-4" /></button>
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-950 px-3 py-1 rounded-full text-xs font-extrabold"><Crown className="w-3.5 h-3.5 text-amber-600" /> Повний абонемент PRO</div>
              <h3 className="text-2xl font-extrabold text-stone-900">Відкрий усі слова та граматику A1–B2</h3>
              <p className="text-sm text-stone-600">Безкоштовно доступні перші 5 слів у кожній категорії всіх рівнів A1–B2 (усього 60 слів) та стартові уроки граматики. З підпискою відкривається вся база слів, усі 74 модулі граматики, Smart Error Bank (тренажер помилок) та безлімітний ШІ-помічник.</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {PLANS.map((plan) => (
                <button key={plan.id} onClick={() => setSelectedPlan(plan.id)} className={`relative p-3.5 rounded-2xl border-2 text-left transition ${selectedPlan === plan.id ? 'border-amber-500 bg-amber-50/70' : 'border-stone-200'}`}>
                  {plan.discount && <span className="absolute -top-2.5 right-2 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{plan.discount}</span>}
                  <div className="text-xs font-bold text-stone-500">{plan.title}</div>
                  <div className="my-2 text-xl font-extrabold text-stone-900">{plan.price} ₴</div>
                  <div className="text-[11px] text-stone-600">{plan.perMonth} грн/міс</div>
                </button>
              ))}
            </div>

            {!user ? (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between gap-3">
                <p className="text-xs text-amber-950">Спершу увійди в акаунт, щоб система знала, на який e-mail активувати підписку.</p>
                <button onClick={() => { setShowPaywall(false); openAuth('register'); }} className="shrink-0 bg-amber-400 text-stone-950 font-black text-xs px-3.5 py-2.5 rounded-xl">Увійти</button>
              </div>
            ) : (
              <div className="space-y-3 pt-1">
                <div className="bg-[#F5F3EE] border border-[#E6E2D8] rounded-2xl p-3.5 space-y-2">
                  <p className="text-xs text-stone-700 leading-relaxed">
                    <strong>Крок 1.</strong> Скопіюй свій e-mail та обов’язково встав його в <strong>коментар до платежу</strong> у Monobank (сума: <strong>{currentPlanObj.price} грн</strong>):
                  </p>
                  <div className="flex items-center justify-between gap-2 bg-white border border-stone-200 rounded-xl px-3 py-2">
                    <span className="text-xs font-mono font-bold text-stone-800 truncate">{user.email}</span>
                    <button onClick={handleCopyPayEmail} className="shrink-0 flex items-center gap-1 text-xs font-extrabold text-amber-800 hover:text-amber-900">
                      {emailCopied ? <><Check className="w-3.5 h-3.5" /> Скопійовано</> : <><Copy className="w-3.5 h-3.5" /> Копіювати</>}
                    </button>
                  </div>
                </div>

                <a
                  href={MONO_JAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-[#0F2922] hover:bg-emerald-950 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition shadow-sm"
                >
                  <span>Оплатити {currentPlanObj.price} грн на Монобанку</span>
                  <ExternalLink className="w-4 h-4 text-amber-400" />
                </a>

                <button
                  type="button"
                  onClick={handleCheckProStatus}
                  disabled={checkingPro}
                  className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                >
                  {checkingPro && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Я вже оплатив — перевірити доступ PRO</span>
                </button>

                {proCheckMsg && (
                  <p className="text-xs text-center text-amber-800 font-semibold">{proCheckMsg}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* МОДАЛКА ПОШИРЕННЯ ПРОГРЕСУ */}
      {showShareModal && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-5 max-h-[90vh] overflow-y-auto border border-[#E6E2D8]">
            <button onClick={() => setShowShareModal(false)} className="absolute top-5 right-5 p-2 rounded-full bg-stone-100"><X className="w-4 h-4" /></button>
            <h3 className="text-xl font-extrabold text-stone-900">Поділитися прогресом</h3>
            <div className="bg-gradient-to-br from-[#0F2922] via-emerald-950 to-stone-900 text-white p-6 rounded-2xl space-y-4">
              <div className="flex justify-between"><span className="font-bold text-amber-400 text-sm">deutsch mit Dmytro 🇩🇪</span><Sparkles className="w-4 h-4 text-amber-300" /></div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white/10 rounded-xl p-2.5"><div className="text-xl font-extrabold">{xp}</div><div className="text-[10px] uppercase">Балів XP</div></div>
                <div className="bg-white/10 rounded-xl p-2.5"><div className="text-xl font-extrabold">{learnedIds.length}</div><div className="text-[10px] uppercase">Слів</div></div>
                <div className="bg-white/10 rounded-xl p-2.5"><div className="text-xl font-extrabold">{streak} 🔥</div><div className="text-[10px] uppercase">Днів</div></div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-stone-900">Досягнення</h4>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950">
                  {unlockedCount} з {userAchievements.length}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                {userAchievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border text-left ${
                      ach.unlocked ? 'bg-amber-50/80 border-amber-200 text-stone-900' : 'bg-[#F5F3EE] border-[#E6E2D8] text-stone-400 opacity-65'
                    }`}
                  >
                    <span className="text-xl shrink-0">{ach.unlocked ? ach.icon : '🔒'}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{ach.title}</div>
                      <div className="text-[11px] leading-snug">{ach.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={handleCopyShare} className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-sm flex items-center justify-center gap-2">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Скопійовано!' : 'Скопіювати результат'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
