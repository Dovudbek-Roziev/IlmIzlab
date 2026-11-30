import { useCallback, useState } from 'react';
import { ActivityIndicator, View, Text, Pressable } from 'react-native';
import { Redirect, useFocusEffect } from 'expo-router';
import { loadProfile } from '../src/database/profile';
import { colors } from '../src/design/tokens';
export default function Entry(){
 const [state,setState]=useState<'loading'|'new'|'ready'|'error'>('loading');
 const [retry,setRetry]=useState(0);
 useFocusEffect(useCallback(()=>{let active=true;setState('loading');loadProfile().then(p=>{if(active)setState(p?'ready':'new')}).catch(()=>{if(active)setState('error')});return()=>{active=false}},[retry]));
 if(state==='new')return <Redirect href="/onboarding"/>;
 if(state==='ready')return <Redirect href="/home"/>;
 return <View style={{flex:1,backgroundColor:colors.background,alignItems:'center',justifyContent:'center',gap:16}}>{state==='error'?<Pressable onPress={()=>setRetry(x=>x+1)}><Text style={{color:colors.text}}>Yuklashda xato. Qayta urinish</Text></Pressable>:<ActivityIndicator color={colors.primary}/>}</View>;
}
