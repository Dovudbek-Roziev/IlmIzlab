import { BackButton } from '../src/design/BackButton';
﻿import { useCallback, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, router } from 'expo-router';
import { ScrollView, Text, TextInput, Pressable, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { curriculumLessons } from '../src/content/lessons';
import { lessonTargets } from '../src/content/curriculum';
import { isReadyLesson } from '../src/content/lesson-quality';
import { revisionExercises } from '../src/content/revision-exercises';
import type { Lesson } from '../src/content/model';
import { colors, subjects } from '../src/design/tokens';
import { getProgress } from '../src/database/progress';

const levels = ['Boshlang‘ich', 'Amaliy', 'Ilg‘or', 'Yakuniy loyiha'];

function LessonLinks({ items, completed, exercise = false }: { items: Lesson[]; completed: Set<string>; exercise?: boolean }) {
 return <View style={styles.list}>{items.map(lesson => <Pressable
  key={lesson.id} accessibilityRole="button"
  accessibilityLabel={lesson.title + (completed.has(lesson.id) ? ', o‘zlashtirilgan' : ', ochish')}
  onPress={() => router.push({ pathname: '/lesson', params: { id: lesson.id } })}
  style={({ pressed }) => [styles.lesson, { opacity: pressed ? 0.7 : 1 }]}
 >
  <Ionicons name={completed.has(lesson.id) ? 'checkmark-circle' : 'book-outline'} size={22} color={colors.primary} />
  <View style={{ flex: 1, gap: 6 }}>
   <Text style={styles.lessonTitle}>{lesson.title}</Text>
   <Text style={styles.meta}>{lesson.minutes} daq · {exercise ? 'Mashq' : isReadyLesson(lesson) ? 'To‘liq dars' : 'Qoralama'}</Text>
  </View>
  <Ionicons name="chevron-forward" size={18} color={colors.muted} />
 </Pressable>)}</View>;
}

export default function Subject() {
 const { id } = useLocalSearchParams<{ id: string }>();
 const subject = subjects.find(item => item.id === id);
 const [open, setOpen] = useState<number[]>([0]);
 const [query, setQuery] = useState('');
 const [completed, setCompleted] = useState(new Set<string>());
 const [status, setStatus] = useState('');
 useFocusEffect(useCallback(() => {
  let active = true;
  setStatus('Natijalar yuklanmoqda…');
  getProgress().then(rows => {
   if (active) {
    setCompleted(new Set(rows.filter(row => row.subjectId === id && row.best >= 80).map(row => row.lessonId)));
    setStatus('');
   }
  }).catch(() => { if (active) setStatus('Natijalarni yuklab bo‘lmadi. Darslarni ochishingiz mumkin.'); });
  return () => { active = false; };
 }, [id]));
 const available = curriculumLessons.filter(lesson => lesson.subject === id);
 const search = query.trim().toLowerCase();
 const visible = available.filter(lesson => (lesson.title + ' ' + lesson.module).toLowerCase().includes(search));
 const exercises = revisionExercises.filter(lesson => lesson.subject === id);
 const done = available.filter(lesson => completed.has(lesson.id)).length;

 return <SafeAreaView style={styles.screen}>
  <ScrollView contentContainerStyle={styles.content}>
   <BackButton fallback="/subjects" />
   {subject ? <>
    <View style={styles.hero}>
     <Ionicons name={subject.icon} size={36} color={subject.color} />
     <Text accessibilityRole="header" style={styles.title}>{subject.title}</Text>
     <Text style={styles.meta}>{subject.subtitle}</Text>
     <Text style={{ color: colors.text }}>{available.length} ta dars · maqsad {lessonTargets[subject.id]} ta</Text>
     <Text style={styles.meta}>{available.filter(isReadyLesson).length} ta to‘liq dars</Text>
     <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: available.length, now: done }} style={styles.track}>
      <View style={{ height: 6, width: (available.length ? done / available.length * 100 : 0) + '%' as `${number}%`, backgroundColor: subject.color }} />
     </View>
     <Text style={styles.meta}>{status || done + ' ta darsda 80% yoki yuqori natija'}</Text>
    </View>
    <TextInput accessibilityLabel="Fan ichidan dars qidirish" value={query} onChangeText={setQuery} placeholder="Dars yoki modul nomini qidiring" placeholderTextColor={colors.muted} style={styles.search} />
    {!!query && <Pressable accessibilityRole="button" onPress={() => setQuery('')} style={styles.back}><Text style={styles.meta}>Qidiruvni tozalash</Text></Pressable>}
    {!!search && <Text accessibilityLiveRegion="polite" style={styles.meta}>{visible.length ? visible.length + ' ta dars topildi' : 'Mos dars topilmadi'}</Text>}
    {levels.map((title, index) => {
     const items = visible.filter(lesson => lesson.level === index + 1);
     if (!items.length) return null;
     const expanded = !!search || open.includes(index);
     return <View key={title} style={styles.section}>
      <Pressable disabled={!!search} accessibilityRole={search ? 'header' : 'button'} accessibilityState={{ expanded }} onPress={() => setOpen(current => current.includes(index) ? current.filter(value => value !== index) : [...current, index])} style={styles.sectionHeader}>
       <View style={{ flex: 1, gap: 5 }}><Text style={styles.heading}>{title}</Text><Text style={styles.meta}>{items.length} ta dars</Text></View>
       {!search && <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={22} color={colors.muted} />}
      </Pressable>
      {expanded && <LessonLinks items={items} completed={completed} />}
     </View>;
    })}
    {!search && exercises.length > 0 && <View style={styles.section}><Text style={styles.heading}>Mustahkamlash mashqlari</Text><LessonLinks items={exercises} completed={completed} exercise /></View>}
   </> : <Text style={{ color: colors.text }}>Fan topilmadi</Text>}
  </ScrollView>
 </SafeAreaView>;
}

const styles = StyleSheet.create({
 screen: { flex: 1, backgroundColor: colors.background },
 search: { minHeight: 48, borderRadius: 12, paddingHorizontal: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, color: colors.text, fontSize: 16 },
 content: { padding: 20, paddingBottom: 40, gap: 20, maxWidth: 760, width: '100%', alignSelf: 'center' },
 back: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 },
 hero: { backgroundColor: colors.elevated, borderRadius: 24, padding: 24, gap: 14 },
 title: { color: colors.text, fontSize: 30, fontWeight: '800' },
 heading: { color: colors.text, fontSize: 21, fontWeight: '700' },
 meta: { color: colors.muted, fontSize: 14, lineHeight: 21 },
 section: { gap: 14 },
 sectionHeader: { flexDirection: 'row', alignItems: 'center', minHeight: 56, gap: 12 },
 list: { backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden' },
 lesson: { flexDirection: 'row', alignItems: 'center', padding: 18, gap: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border, minHeight: 76 },
 lessonTitle: { color: colors.text, fontSize: 16, fontWeight: '600', lineHeight: 23 },
 track: { height: 6, borderRadius: 6, overflow: 'hidden', backgroundColor: colors.background },
});
