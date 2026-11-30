import { useState,useRef } from 'react';
import { Alert,Text,View,Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import * as FS from 'expo-file-system/legacy';
import { exportBackup,validateBackup,restoreBackup } from '../src/database/backup';
import { colors } from '../src/design/tokens';
export default function Backup(){
 const [busy,B]=useState(false),[status,S]=useState('');
 const lock=useRef(false);
 async function run(action:()=>Promise<void>){if(lock.current)return;lock.current=true;B(true);S('');try{await action()}catch(e){S(e instanceof Error?e.message:'Amal bajarilmadi')}finally{lock.current=false;B(false)}}
 async function exportFile(){
 if(!FS.cacheDirectory||!await Sharing.isAvailableAsync())throw new Error('Fayl ulashish mavjud emas');
 const uri=FS.cacheDirectory+'ilmizlab-'+Date.now()+'.json';
 try{await FS.writeAsStringAsync(uri,await exportBackup());await Sharing.shareAsync(uri,{mimeType:'application/json',dialogTitle:'Backup faylini saqlash'});}
 finally{await FS.deleteAsync(uri,{idempotent:true}).catch(()=>{})}
 }
 async function importFile(){
 const result=await DocumentPicker.getDocumentAsync({type:'application/json',copyToCacheDirectory:true});
 if(result.canceled)return;
 const asset=result.assets[0];
 if(asset.size!==undefined&&asset.size>10000000)throw new Error('Fayl juda katta');
 const raw=await FS.readAsStringAsync(asset.uri);validateBackup(raw);
 const approved=await new Promise<boolean>(resolve=>Alert.alert('Backup tiklansinmi?','Hozirgi profil va o‘quv natijalari fayldagi ma’lumotlar bilan almashtiriladi.',[{text:'Bekor qilish',style:'cancel',onPress:()=>resolve(false)},{text:'Tiklash',style:'destructive',onPress:()=>resolve(true)}],{cancelable:false}));
 if(approved){await restoreBackup(raw);S('Ma’lumotlar tiklandi');}
 }
 return <SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:24,gap:20}}><Pressable disabled={busy} onPress={()=>router.back()}><Text style={{color:colors.primary,padding:12}}>‹ Orqaga</Text></Pressable><Text style={{color:colors.text,fontSize:28,fontWeight:'800'}}>Backup va Restore</Text><Text style={{color:colors.muted,lineHeight:23}}>Fayl shifrlanmagan. Uni xavfsiz joyda saqlang. Tiklash mavjud ma’lumotlarni almashtiradi.</Text>{[{title:'Backup yaratish',action:exportFile},{title:'Backup faylidan tiklash',action:importFile}].map(x=><Pressable key={x.title} disabled={busy} onPress={()=>void run(x.action)} style={{backgroundColor:colors.surface,padding:20,borderRadius:18,opacity:busy?0.5:1}}><Text style={{color:colors.primary,fontWeight:'700'}}>{x.title}</Text></Pressable>)}<Text style={{color:colors.muted}}>{busy?'Bajarilmoqda…':status}</Text></SafeAreaView>
}
