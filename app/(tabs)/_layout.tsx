import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../src/design/tokens';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useWindowDimensions } from 'react-native';

export default function TabLayout(){
 const { bottom } = useSafeAreaInsets();
 const { fontScale } = useWindowDimensions();
 const labelHeight = Math.ceil(16 * Math.max(1, fontScale));
 const bottomPadding = bottom + 6;
 return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:colors.primary,tabBarInactiveTintColor:colors.muted,tabBarLabelPosition:'below-icon',tabBarStyle:{height:36+labelHeight+bottomPadding,paddingBottom:bottomPadding,backgroundColor:colors.surface,borderTopColor:colors.border,paddingTop:5},tabBarLabelStyle:{fontSize:12,fontWeight:'600'}}}>
 <Tabs.Screen name="home" options={{title:'Bosh sahifa',tabBarIcon:({focused,size})=><Ionicons name="home-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 <Tabs.Screen name="subjects" options={{title:'Fanlar',tabBarIcon:({focused,size})=><Ionicons name="library-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 <Tabs.Screen name="progress" options={{title:'Natijalar',tabBarIcon:({focused,size})=><Ionicons name="stats-chart-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 <Tabs.Screen name="profile" options={{title:'Profil',tabBarIcon:({focused,size})=><Ionicons name="person-outline" color={focused?colors.primary:colors.muted} size={size}/>}}/>
 </Tabs>;
}
