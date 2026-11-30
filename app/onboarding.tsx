import { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { colors } from '../src/design/tokens';
import { saveProfile } from '../src/database/profile';
export default function Onboarding() {
 const [firstName,setFirst]=useState('');
 const [lastName,setLast]=useState('');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 async function start(){
  if(busy || !firstName.trim())return;
  setBusy(true);setError('');
  try{await saveProfile({firstName,lastName});router.replace('/');}
  catch(e){setError(e instanceof Error?e.message:'Saqlashda xato yuz berdi.');}
  finally{setBusy(false);}
 }
 return <SafeAreaView style={s.root}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.content}>
 <View style={s.logo}><Ionicons name="book-outline" size={48} color={colors.primary}/></View>
 <Text style={s.brand}>IlmIzlab</Text><Text style={s.title}>Ilm sari birinchi qadam</Text>
 <Text style={s.body}>O‘zingizni tanishtiring. Hisob ochish yoki internet kerak emas.</Text>
 <View style={s.form}><Text style={s.label}>Ismingiz</Text><TextInput accessibilityLabel="Ismingiz" style={s.input} placeholder="Ismingizni kiriting" placeholderTextColor={colors.muted} maxLength={80} value={firstName} onChangeText={setFirst}/>
 <Text style={s.label}>Familiyangiz (ixtiyoriy)</Text><TextInput accessibilityLabel="Familiyangiz" style={s.input} placeholder="Familiyangizni kiriting" placeholderTextColor={colors.muted} maxLength={80} value={lastName} onChangeText={setLast}/>
 {!!error&&<Text accessibilityRole="alert" style={{color:colors.danger}}>{error}</Text>}
 <Pressable accessibilityRole="button" disabled={busy||!firstName.trim()} onPress={()=>void start()} style={[s.button,{opacity:busy||!firstName.trim()?0.5:1}]}><Text style={s.buttonText}>{busy?'Saqlanmoqda…':'Boshlash'}</Text><Ionicons name="arrow-forward" size={20} color={colors.background}/></Pressable></View>
 <Text style={s.body}>Ma’lumotlaringiz faqat qurilmangizda saqlanadi.</Text>
 </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.background},content:{flexGrow:1,justifyContent:'center',padding:24,gap:16,maxWidth:520,width:'100%',alignSelf:'center'},logo:{width:88,height:88,borderRadius:26,backgroundColor:colors.surface,alignItems:'center',justifyContent:'center'},brand:{fontSize:20,fontWeight:'800',color:colors.primary},title:{fontSize:32,fontWeight:'800',color:colors.text},body:{fontSize:15,lineHeight:23,color:colors.muted},form:{backgroundColor:colors.surface,borderRadius:24,padding:20,gap:12},label:{color:colors.text,fontWeight:'600'},input:{minHeight:52,borderWidth:1,borderColor:colors.border,borderRadius:14,padding:14,color:colors.text,backgroundColor:colors.background,fontSize:16},button:{backgroundColor:colors.primary,borderRadius:16,minHeight:54,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:12},buttonText:{color:colors.background,fontSize:16,fontWeight:'800'}});
