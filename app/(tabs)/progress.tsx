import { useCallback,useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { Text,View,ScrollView,ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors,subjects } from '../../src/design/tokens';
import { curriculumLessons, lessons } from '../../src/content/lessons';
import { achievements } from '../../src/features/achievements';
import { getProgress } from '../../src/database/progress';
export default function Progress(){
 const [rows,setRows]=useState<Awaited<ReturnType<typeof getProgress>>>([]);
 const [status,setStatus]=useState<'loading'|'ready'|'error'>('loading');
 useFocusEffect(useCallback(()=>{let active=true;setStatus('loading');getProgress().then(r=>{if(active){setRows(r);setStatus('ready')}}).catch(()=>{if(active)setStatus('error')});return()=>{active=false}},[]));
 const rewards=achievements(rows);
 const known=rows.filter(r=>lessons.some(l=>l.id===r.lessonId&&l.subject===r.subjectId));
 const courseResults=known.filter(r=>curriculumLessons.some(l=>l.id===r.lessonId));
 return <SafeAreaView edges={['top','left','right']} style={{flex:1,backgroundColor:colors.background}}><ScrollView contentContainerStyle={{padding:20,gap:16}}>
 <Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>Natijalar</Text>
 {status==='loading'?<ActivityIndicator color={colors.primary}/>:status==='error'?<Text style={{color:colors.danger}}>Natijalarni yuklab bo‘lmadi. Sahifaga qayta kiring.</Text>:<>
 <View style={{backgroundColor:colors.elevated,padding:24,borderRadius:24,gap:10}}><Text style={{color:colors.muted}}>Jami test urinishlari</Text><Text style={{color:colors.primary,fontSize:38,fontWeight:'800'}}>{known.reduce((n,r)=>n+r.attempts,0)}</Text><Text style={{color:colors.text}}>Test ishlangan darslar: {courseResults.length} / {curriculumLessons.length}</Text></View>
 <View style={{backgroundColor:colors.surface,padding:20,borderRadius:24,gap:12}}><Text style={{color:colors.highlight,fontSize:22,fontWeight:'800'}}>{rewards.level}-daraja · {rewards.xp} XP</Text><View style={{height:8,backgroundColor:colors.background,borderRadius:8,overflow:'hidden'}}><View style={{height:8,width:`${rewards.levelXP/rewards.nextLevelXP*100}%`,backgroundColor:colors.highlight}}/></View><Text style={{color:colors.muted}}>Keyingi darajagacha {rewards.nextLevelXP-rewards.levelXP} XP</Text></View>
 <Text style={{color:colors.text,fontSize:22,fontWeight:'700'}}>Yutuqlar</Text>
 {rewards.medals.map(m=><View key={m.id} style={{backgroundColor:colors.surface,padding:16,borderRadius:16,gap:6}}><Text style={{color:m.earned?colors.highlight:colors.muted,fontWeight:'700'}}>{m.earned?'★':'☆'} {m.title}</Text><Text style={{color:colors.muted}}>{m.description}</Text><Text style={{color:m.earned?colors.primary:colors.muted}}>{m.earned?'Qo‘lga kiritildi':'Hali ochilmagan'}</Text></View>)}
 {subjects.map(s=>{const total=curriculumLessons.filter(l=>l.subject===s.id).length;const done=courseResults.filter(r=>r.subjectId===s.id);const avg=done.length?Math.round(done.reduce((n,r)=>n+r.best,0)/done.length):null;return <View key={s.id} style={{backgroundColor:colors.surface,borderRadius:20,padding:18,gap:10}}><Text style={{color:s.color,fontSize:18,fontWeight:'700'}}>{s.title}</Text><Text style={{color:colors.text}}>{total?done.length+' / '+total+' test ishlangan':'Darslar hali mavjud emas'}</Text>{total>0&&<View style={{height:8,backgroundColor:colors.background,borderRadius:8,overflow:'hidden'}}><View style={{height:8,width:`${done.length/total*100}%`,backgroundColor:s.color}}/></View>}<Text style={{color:colors.muted}}>{avg===null?'Hali natija yo‘q':'Eng yaxshi ballar o‘rtachasi: '+avg+'%'}</Text></View>})}
 </>}
 </ScrollView></SafeAreaView>;
}
