import { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, FlatList, SafeAreaView, StatusBar,
} from 'react-native';

const ITEMS = [
  { id: '1', icon: '📊', title: 'Dashboard', desc: 'View your analytics' },
  { id: '2', icon: '📁', title: 'Projects',  desc: 'Manage your work'    },
  { id: '3', icon: '💬', title: 'Messages',  desc: '3 unread messages'   },
  { id: '4', icon: '⚙️', title: 'Settings',  desc: 'App preferences'     },
  { id: '5', icon: '👤', title: 'Profile',   desc: 'Your account info'   },
];

function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  return (
    <SafeAreaView style={s.loginBg}>
      <StatusBar barStyle="light-content" />
      <View style={s.loginCard}>
        <View style={s.logoCircle}><Text style={s.logoText}>Z</Text></View>
        <Text style={s.loginTitle}>Welcome back</Text>
        <Text style={s.loginSub}>Sign in to your account</Text>
        <Text style={s.fieldLabel}>Username</Text>
        <TextInput style={s.input} placeholder="Enter username" placeholderTextColor="#888"
          value={username} onChangeText={setUsername} autoCapitalize="none" />
        <Text style={s.fieldLabel}>Password</Text>
        <TextInput style={s.input} placeholder="Enter password" placeholderTextColor="#888"
          value={password} onChangeText={setPassword} secureTextEntry />
        <TouchableOpacity style={s.loginBtn} onPress={onLogin} activeOpacity={0.85}>
          <Text style={s.loginBtnText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function HomeScreen({ onLogout }) {
  return (
    <SafeAreaView style={s.homeBg}>
      <StatusBar barStyle="dark-content" />
      <View style={s.homeHeader}>
        <View>
          <Text style={s.homeGreeting}>Good morning 👋</Text>
          <Text style={s.homeUser}>Alaa</Text>
        </View>
        <TouchableOpacity style={s.logoutBtn} onPress={onLogout}>
          <Text style={s.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>
      <View style={s.banner}>
        <Text style={s.bannerTitle}>Welcome to Zenvertising</Text>
        <Text style={s.bannerSub}>Your workspace is ready. Here's what you can do:</Text>
      </View>
      <FlatList
        data={ITEMS}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16, gap: 10 }}
        renderItem={({ item }) => (
          <View style={s.listItem}>
            <Text style={s.listIcon}>{item.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.listTitle}>{item.title}</Text>
              <Text style={s.listDesc}>{item.desc}</Text>
            </View>
            <Text style={s.listArrow}>›</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return loggedIn
    ? <HomeScreen  onLogout={() => setLoggedIn(false)} />
    : <LoginScreen onLogin={() => setLoggedIn(true)}  />;
}

const s = StyleSheet.create({
  loginBg:      { flex:1, backgroundColor:'#0f0f1a', justifyContent:'center', padding:24 },
  loginCard:    { backgroundColor:'#1a1a2e', borderRadius:20, padding:28 },
  logoCircle:   { width:56, height:56, borderRadius:28, backgroundColor:'#6C63FF',
                  alignItems:'center', justifyContent:'center', marginBottom:20 },
  logoText:     { color:'#fff', fontSize:26, fontWeight:'700' },
  loginTitle:   { color:'#f0f0f0', fontSize:22, fontWeight:'600', marginBottom:4 },
  loginSub:     { color:'#888', fontSize:14, marginBottom:24 },
  fieldLabel:   { color:'#aaa', fontSize:13, marginBottom:6, marginTop:12 },
  input:        { backgroundColor:'#0f0f1a', borderRadius:10, padding:14,
                  color:'#f0f0f0', fontSize:15, borderWidth:1, borderColor:'#2a2a4a' },
  loginBtn:     { marginTop:28, backgroundColor:'#6C63FF', borderRadius:12,
                  padding:16, alignItems:'center' },
  loginBtnText: { color:'#fff', fontSize:16, fontWeight:'600' },
  homeBg:       { flex:1, backgroundColor:'#f5f5f7' },
  homeHeader:   { flexDirection:'row', justifyContent:'space-between', alignItems:'center',
                  padding:20, backgroundColor:'#fff', borderBottomWidth:0.5,
                  borderBottomColor:'#e0e0e0' },
  homeGreeting: { color:'#888', fontSize:13 },
  homeUser:     { color:'#111', fontSize:20, fontWeight:'700' },
  logoutBtn:    { backgroundColor:'#fff0f0', paddingHorizontal:14, paddingVertical:8,
                  borderRadius:20 },
  logoutText:   { color:'#e24b4a', fontSize:13, fontWeight:'500' },
  banner:       { margin:16, backgroundColor:'#6C63FF', borderRadius:16, padding:20 },
  bannerTitle:  { color:'#fff', fontSize:17, fontWeight:'700', marginBottom:6 },
  bannerSub:    { color:'rgba(255,255,255,0.75)', fontSize:13, lineHeight:20 },
  listItem:     { flexDirection:'row', alignItems:'center', backgroundColor:'#fff',
                  borderRadius:14, padding:16, gap:12 },
  listIcon:     { fontSize:24 },
  listTitle:    { color:'#111', fontSize:15, fontWeight:'600' },
  listDesc:     { color:'#888', fontSize:13, marginTop:2 },
  listArrow:    { color:'#ccc', fontSize:22 },
});
