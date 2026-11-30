import { useCallback,useState } from 'react';
import { useFocusEffect,router,useLocalSearchParams } from 'expo-router';
import { Text,View,TextInput,Pressable,ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../src/design/tokens';
import { loadProfile,saveProfile } from '../src/database/profile';
import { listLibrary } from '../src/database/library';
import { lessons } from '../src/content/lessons';
export default function ProfileScreen(){
 const {section}=useLocalSearchParams<{section:string}>();
 const [first,F]=useState(''),[last,L]=useState(''),[ready,R]=useState(false),[busy,B]=useState(false),[status,S]=useState('');
 const [library,A]=useState<Awaited<ReturnType<typeof listLibrary>>>([]);
 useFocusEffect(useCallback(()=>{let live=true;R(false);S('');Promise.all([loadProfile(),listLibrary()]).then(([p,a])=>{if(live){F(p?.firstName??'');L(p?.lastName??'');A(a);R(true)}}).catch(()=>{if(live)S('Yuklashda xato')});return()=>{live=false}},[]));
 async function save(){if(busy||!ready||!first.trim())return;B(true);try{await saveProfile({firstName:first,lastName:last});S('Profil saqlandi')}catch{S('Saqlashda xato')}finally{B(false)}}
 const card={backgroundColor:colors.surface,borderRadius:20,padding:18,gap:12};
 const input={backgroundColor:colors.background,color:colors.text,padding:14,borderRadius:12,minHeight:48};
 return <SafeAreaView edges={['top','left','right']} style={{flex:1,backgroundColor:colors.background}}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:20,gap:18}}>
 <Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>{section==='edit'?'Shaxsiy ma’lumotlar':section==='saved'?'Saralangan darslar':'Konspektlar'}</Text>
 <Pressable onPress={()=>router.back()}><Text style={{color:colors.primary,padding:12}}>‹ Orqaga</Text></Pressable>
 {section==='edit'&&<View style={card}><Text style={{color:colors.muted}}>Mahalliy profil</Text><Text style={{color:colors.text}}>Ism</Text><TextInput accessibilityLabel="Ism" editable={ready&&!busy} value={first} onChangeText={F} maxLength={80} style={input}/><Text style={{color:colors.text}}>Familiya (ixtiyoriy)</Text><TextInput accessibilityLabel="Familiya" editable={ready&&!busy} value={last} onChangeText={L} maxLength={80} style={input}/><Pressable disabled={!ready||busy||!first.trim()} onPress={()=>void save()} style={{backgroundColor:colors.primary,padding:14,borderRadius:12,opacity:ready&&!busy&&first.trim()?1:0.5}}><Text style={{color:colors.background,fontWeight:'700',textAlign:'center'}}>Saqlash</Text></Pressable>{!!status&&<Text style={{color:colors.muted}}>{status}</Text>}</View>}
 {['Saralangan darslar','Konspektlar'].map((title,i)=>{if(section!==(i===0?'saved':'notes'))return null;const items=library.filter(r=>i===0?r.bookmarked===1:!!r.note.trim());return <View key={title} style={card}><Text style={{color:colors.primary,fontSize:20,fontWeight:'700'}}>{title}</Text>{items.length===0?<Text style={{color:colors.muted}}>Hali mavjud emas</Text>:items.map(r=><Pressable key={r.lessonId} disabled={!lessons.some(l=>l.id===r.lessonId)} onPress={()=>router.push({pathname:'/lesson',params:{id:r.lessonId}})} style={{padding:12,backgroundColor:colors.elevated,borderRadius:12,gap:6}}><Text style={{color:colors.text,fontWeight:'700'}}>{lessons.find(l=>l.id===r.lessonId)?.title??'Dars mavjud emas'}</Text>{i===1&&<Text numberOfLines={3} style={{color:colors.muted}}>{r.note}</Text>}</Pressable>)}</View>})}
 </ScrollView></SafeAreaView>;
}
