import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '../design/tokens';
import type { Block } from '../content/model';

export function normalizeAnswer(value: string) {
 return value.trim().toLowerCase().replace(/[‘’ʻʼ]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
}

export function WritingPractice({ block }: { block: Extract<Block, { type: 'writing' }> }) {
 const [answer, setAnswer] = useState('');
 const [result, setResult] = useState<'empty' | 'correct' | 'retry' | null>(null);
 const [showHint, setShowHint] = useState(false);
 function check() {
  const normalized = normalizeAnswer(answer);
  setResult(!normalized ? 'empty' : block.answers.some(item => normalizeAnswer(item) === normalized) ? 'correct' : 'retry');
 }
 return <View style={{ gap: 14 }}>
  <Text style={{ color: colors.primary, fontSize: 20, fontWeight: '700' }}>{block.title}</Text>
  <Text style={{ color: colors.text, fontSize: 16, lineHeight: 25 }}>{block.question}</Text>
  <TextInput accessibilityLabel={block.question} value={answer} onChangeText={value => { setAnswer(value); setResult(null); }}
   autoCorrect={false} autoCapitalize="sentences" multiline maxLength={500}
   placeholder="Javobingizni kiriting" placeholderTextColor={colors.muted}
   style={{ color: colors.text, backgroundColor: colors.background, padding: 16, borderRadius: 12, minHeight: 88, textAlignVertical: 'top', fontSize: 17 }} />
  <Pressable accessibilityRole="button" onPress={check} style={{ backgroundColor: colors.primary, padding: 16, borderRadius: 12 }}>
   <Text style={{ color: colors.background, textAlign: 'center', fontWeight: '700' }}>Tekshirish</Text>
  </Pressable>
  <Pressable accessibilityRole="button" accessibilityState={{ expanded: showHint }} onPress={() => setShowHint(value => !value)} style={{ minHeight: 48, justifyContent: 'center' }}>
   <Text style={{ color: colors.highlight }}>{showHint ? 'Yordamni yopish' : 'Yordam olish'}</Text>
  </Pressable>
  {showHint && <Text style={{ color: colors.muted, lineHeight: 24 }}>{block.hint}</Text>}
  {result && <View accessibilityLiveRegion="polite" style={{ gap: 8 }}>
   <Text style={{ color: result === 'correct' ? colors.primary : colors.highlight, lineHeight: 24 }}>
    {result === 'correct' ? 'To‘g‘ri!' : result === 'empty' ? 'Javob kiriting.' : 'Javob namunaga mos kelmadi. Shart va yordamni tekshirib, yana urinib ko‘ring.'}
   </Text>
   {result === 'correct' && <Text style={{ color: colors.text, lineHeight: 24 }}>{block.explanation}</Text>}
  {result === 'retry' && <Text style={{ color: colors.muted, lineHeight: 24 }}>Tekshirish uchun darsda ko‘rsatilgan javob namunasi ishlatiladi.</Text>}
  </View>}
  <Pressable accessibilityRole="button" onPress={() => { setAnswer(''); setResult(null); setShowHint(false); }} style={{ minHeight: 48, justifyContent: 'center' }}>
   <Text style={{ color: colors.muted }}>Qayta boshlash</Text>
  </Pressable>
 </View>;
}
