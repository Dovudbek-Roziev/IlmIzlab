import { Text,View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/design/tokens';
export default function Progress(){return <SafeAreaView style={{flex:1,backgroundColor:colors.background,padding:20,gap:20}}><Text style={{color:colors.text,fontSize:30,fontWeight:'800'}}>Natijalar</Text><View style={{backgroundColor:colors.surface,borderRadius:24,padding:24,gap:12}}><Ionicons name="stats-chart-outline" size={40} color={colors.primary}/><Text style={{color:colors.text,fontSize:20,fontWeight:'700'}}>O‘quv statistikasi</Text><Text style={{color:colors.muted,lineHeight:22}}>Darslar va natijalarni hisoblash tizimi hali ulanmagan.</Text></View></SafeAreaView>}
