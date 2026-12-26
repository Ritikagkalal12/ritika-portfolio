import { useEffect, useRef, useState } from 'react';
import { Image, Linking, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { ABOUT_SKILLS, EXPERIENCE, LINKS, PROJECTS, QUESTIONS, ROLES, SKILLS } from './src/data';
import { MONO, SERIF, THEMES } from './src/theme';

function useTyping(words) {
  const [state, setState] = useState({ word: 0, len: words[0].length, dir: -1 });
  useEffect(() => {
    const full = state.len === words[state.word].length && state.dir < 0;
    const id = setTimeout(() => {
      setState(({ word, len, dir }) => {
        const next = len + dir;
        if (next === 0) return { word: (word + 1) % words.length, len: 0, dir: 1 };
        return { word, len: next, dir: next === words[word].length ? -1 : dir };
      });
    }, full ? 1600 : state.dir < 0 ? 35 : 75);
    return () => clearTimeout(id);
  }, [state, words]);
  return words[state.word].slice(0, state.len);
}

function TypingRole({ c }) {
  const role = useTyping(ROLES);
  return <Text style={[s.mono, { color: c.ink, fontSize: 19, marginTop: 16, minHeight: 28 }]}>{role}▍</Text>;
}

function Heading({ c, wide, tag, title }) {
  return (
    <View style={s.heading}>
      <Text style={[s.mono, { color: c.acc }]}>// {tag}</Text>
      <Text accessibilityRole="header" style={{ color: c.ink, fontSize: wide ? 40 : 30, fontWeight: '800' }}>{title}</Text>
    </View>
  );
}

function Chips({ c, items }) {
  return (
    <View style={s.wrap}>
      {items.map((x) => (
        <Text key={x} style={[s.chip, s.mono, { color: c.ink, backgroundColor: c.soft, borderColor: c.line }]}>{x}</Text>
      ))}
    </View>
  );
}

function Button({ c, label, solid, onPress }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.button, { borderColor: c.acc, backgroundColor: solid ? c.acc : 'transparent', opacity: pressed ? 0.7 : 1 }]}>
      <Text style={{ color: solid ? c.bg : c.acc, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}

function IconButton({ c, icon, label, onPress }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={s.icon}>
      <FontAwesome name={icon} size={19} color={c.mut} />
    </Pressable>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Portfolio />
    </SafeAreaProvider>
  );
}

function Portfolio() {
  const { width } = useWindowDimensions();
  const wide = width >= 820;
  const [mode, setMode] = useState('dark');
  const [tab, setTab] = useState('Development');
  const [chat, setChat] = useState([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const c = THEMES[mode];

  const scroller = useRef(null);
  const pos = useRef({ sections: {}, row: 0, list: 0, projects: [] });
  const goTo = (name) => scroller.current?.scrollTo({ y: pos.current.sections[name] ?? 0, animated: true });
  const mark = (name) => (e) => { pos.current.sections[name] = e.nativeEvent.layout.y; };

  const onScroll = ({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }) => {
    const { sections, row, list, projects } = pos.current;
    setProgress(contentOffset.y / Math.max(1, contentSize.height - layoutMeasurement.height));
    const line = contentOffset.y + layoutMeasurement.height / 2 - (sections.work ?? 0) - row - list;
    setActive(projects.reduce((found, y, i) => (line >= y ? i : found), 0));
  };

  const open = (kind) => {
    const value = LINKS[kind];
    if (!value) return goTo('contact');
    Linking.openURL(kind === 'email' ? `mailto:${value}` : value);
  };

  const h1 = { color: c.ink, fontSize: wide ? 100 : 60, fontWeight: '800', letterSpacing: -3, lineHeight: wide ? 102 : 62 };
  const body = { color: c.mut, fontSize: 16, lineHeight: 26 };
  const strong = { color: c.ink, fontWeight: '700' };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <View style={{ height: 3, width: `${Math.min(100, Math.max(0, progress * 100))}%`, backgroundColor: c.acc }} />

      <View style={{ borderBottomWidth: 1, borderColor: c.line }}>
        <View style={[s.container, s.header]}>
          <Text style={{ color: c.ink, fontSize: 20, fontWeight: '800' }}>ritika<Text style={{ color: c.acc }}>.</Text></Text>
          <View style={s.headerRight}>
            {wide && [['About', 'about'], ['Experience', 'experience'], ['Projects', 'work'], ['Contact', 'contact']].map(([label, key]) => (
              <Pressable key={key} accessibilityRole="link" onPress={() => goTo(key)} style={s.navItem}>
                <Text style={{ color: c.mut, fontWeight: '500' }}>{label}</Text>
              </Pressable>
            ))}
            <IconButton c={c} icon="linkedin" label="LinkedIn" onPress={() => open('linkedin')} />
            <IconButton c={c} icon="github" label="GitHub" onPress={() => open('github')} />
            <IconButton c={c} icon="envelope" label="Email" onPress={() => open('email')} />
            <IconButton c={c} icon={mode === 'dark' ? 'sun-o' : 'moon-o'} label="Switch light or dark mode" onPress={() => setMode(mode === 'dark' ? 'light' : 'dark')} />
          </View>
        </View>
      </View>

      <ScrollView ref={scroller} onScroll={onScroll} scrollEventThrottle={32}>
        <View style={[s.container, s.hero, wide && s.row]}>
          <View style={wide && { flex: 1.3 }}>
            <Text style={[s.mono, { color: c.acc }]}>Hello, I'm</Text>
            <Text style={h1}>Ritika</Text>
            <Text style={[h1, { color: c.acc }]}>Kalal</Text>
            <TypingRole c={c} />
            <Text style={[body, { marginTop: 12, maxWidth: 480 }]}>I create clean, reliable and user-friendly mobile and web applications, from the first screen to the store release.</Text>
            <View style={[s.wrap, { marginTop: 22 }]}>
              <Button c={c} solid label="Explore my work" onPress={() => goTo('work')} />
              <Button c={c} label="Let's talk" onPress={() => goTo('contact')} />
            </View>
          </View>
          <View style={[s.photoRing, wide && { flex: 1 }]}>
            <View style={{ padding: 10, borderRadius: 999, backgroundColor: c.soft }}>
              <Image source={require('./assets/photo.jpg')} accessibilityLabel="Ritika Kalal" style={{ width: wide ? 320 : 240, height: wide ? 320 : 240, borderRadius: 999 }} />
            </View>
          </View>
        </View>

        <View onLayout={mark('about')} style={[s.container, s.section]}>
          <Heading c={c} wide={wide} tag="about" title="About me" />
          <View style={{ maxWidth: 700, gap: 14 }}>
            <Text style={[body, { color: c.ink }]}>I'm a Software Engineer in Bengaluru with 3+ years of experience in React Native, building applications for both iOS and Android.</Text>
            <Text style={[body, { color: c.ink }]}>I enjoy turning requirements into simple, dependable interfaces, and I'm comfortable working across UI, APIs, native setup and app releases.</Text>
            <Text style={body}>Open to relocation to the USA, Germany, Australia and Singapore. I will need visa sponsorship.</Text>
            <Chips c={c} items={ABOUT_SKILLS} />
          </View>
        </View>

        <View onLayout={mark('experience')} style={[s.container, s.section]}>
          <Heading c={c} wide={wide} tag="experience" title="Where I've worked" />
          <Text style={[strong, { fontSize: 20 }]}>Software Engineer · Pi Square Technologies Pvt Ltd</Text>
          <Text style={[s.mono, { color: c.mut, marginTop: 6, marginBottom: 22 }]}>Feb 2023 to present · Bengaluru</Text>
          <View style={[s.wrap, { marginBottom: 18 }]}>
            {Object.keys(EXPERIENCE).map((key) => (
              <Pressable key={key} accessibilityRole="tab" accessibilityState={{ selected: tab === key }} onPress={() => setTab(key)} style={[s.tab, { borderColor: tab === key ? c.acc : c.line, backgroundColor: tab === key ? c.soft : 'transparent' }]}>
                <Text style={{ color: tab === key ? c.acc : c.mut, fontWeight: '600' }}>{key}</Text>
              </Pressable>
            ))}
          </View>
          {EXPERIENCE[tab].map((line) => <Text key={line} style={[body, { color: c.ink, marginBottom: 6 }]}>•  {line}</Text>)}
        </View>

        <View onLayout={mark('work')} style={[s.container, s.section]}>
          <Heading c={c} wide={wide} tag="selected work" title="Things I've built" />
          <View onLayout={(e) => { pos.current.row = e.nativeEvent.layout.y; }} style={wide && { flexDirection: 'row', gap: 56 }}>
            {wide && (
              <View style={[{ width: 260, alignSelf: 'flex-start' }, Platform.OS === 'web' && { position: 'sticky', top: 30 }]}>
                <View style={{ borderTopWidth: 1, borderColor: c.ink, paddingTop: 20 }}>
                  <Text style={{ fontFamily: SERIF, fontSize: 130, color: c.acc }}>0{active + 1}</Text>
                  <Text style={{ fontFamily: SERIF, fontSize: 30, color: c.ink, fontWeight: '600' }}>{PROJECTS[active].name}</Text>
                  <Text style={[body, { marginTop: 6 }]}>{PROJECTS[active].kind}</Text>
                  <Text style={[s.mono, { color: c.mut, fontSize: 12 }]}>{PROJECTS[active].tools}</Text>
                  <View style={[s.wrap, { marginTop: 24 }]}>
                    {PROJECTS.map((p, i) => <View key={p.name} style={{ width: 34, height: 2, backgroundColor: i === active ? c.acc : c.line }} />)}
                  </View>
                </View>
              </View>
            )}
            <View onLayout={(e) => { pos.current.list = wide ? 0 : e.nativeEvent.layout.y; }} style={wide && { flex: 1 }}>
              {PROJECTS.map((p, i) => (
                <View key={p.name} onLayout={(e) => { pos.current.projects[i] = e.nativeEvent.layout.y; }} style={{ paddingBottom: 56 }}>
                  <Text style={[s.chip, s.mono, { alignSelf: 'flex-start', color: c.acc, borderColor: c.acc }]}>0{i + 1} · {p.status}</Text>
                  <Text style={{ fontFamily: SERIF, fontSize: wide ? 44 : 32, fontWeight: '600', color: c.ink, marginVertical: 12 }}>{p.name}</Text>
                  <Text style={body}>{p.about}</Text>
                  <Text style={{ color: c.acc, fontWeight: '700', marginTop: 22, marginBottom: 10 }}>My contribution</Text>
                  {p.work.map(([title, text]) => (
                    <Text key={title} style={[body, { color: c.ink, marginBottom: 8 }]}>•  <Text style={strong}>{title}.</Text> {text}</Text>
                  ))}
                  {p.challenge && <Text style={[body, { color: c.ink, marginVertical: 8 }]}><Text style={strong}>Technical challenge:</Text> {p.challenge}</Text>}
                  <View style={{ marginTop: 10 }}><Chips c={c} items={p.stack} /></View>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={[s.container, s.section]}>
          <Heading c={c} wide={wide} tag="skills" title="My toolkit" />
          <View style={[{ gap: 16 }, wide && { flexDirection: 'row' }]}>
            {Object.entries(SKILLS).map(([title, items]) => (
              <View key={title} style={[s.card, wide && { flex: 1 }, { backgroundColor: c.card, borderColor: c.line }]}>
                <Text style={[strong, { fontSize: 18 }]}>{title}</Text>
                <Chips c={c} items={items} />
              </View>
            ))}
          </View>
        </View>

        <View style={[s.container, s.section]}>
          <Heading c={c} wide={wide} tag="education" title="Education" />
          <Text style={[strong, { fontSize: 20 }]}>B.E. in Computer Science and Engineering</Text>
          <Text style={body}>Angadi Institute of Technology and Management, Belgaum</Text>
          <Text style={[s.mono, { color: c.mut }]}>2018 to 2022</Text>
        </View>

        <View onLayout={mark('contact')} style={[s.container, s.section]}>
          <View style={[s.talk, wide && { flexDirection: 'row' }, { backgroundColor: c.card, borderColor: c.line }]}>
            <View style={[{ gap: 12 }, wide && { flex: 1 }]}>
              <Heading c={c} wide={wide} tag="let's connect" title="Have an idea or an open role? Let's talk." />
              <Text style={body}>I'm looking for frontend and React Native opportunities.</Text>
              {[['envelope', 'Email', 'email'], ['linkedin', 'LinkedIn', 'linkedin'], ['github', 'GitHub', 'github']].map(([icon, label, key]) => (
                <Pressable key={key} accessibilityRole="link" onPress={() => open(key)} style={[s.way, { borderColor: c.line }]}>
                  <FontAwesome name={icon} size={18} color={c.acc} />
                  <Text style={{ color: c.ink, flexShrink: 1 }}>{LINKS[key] || `Add your ${label}`}</Text>
                </Pressable>
              ))}
            </View>
            <View style={[s.chat, wide && { flex: 1 }, { backgroundColor: c.soft }]}>
              <Text style={[s.msg, { backgroundColor: c.card, color: c.ink }]}>Hi! 👋 Pick a question to get a quick answer about me.</Text>
              {chat.slice(-6).map((m, i) => (
                <Text key={i} style={[s.msg, m.me ? { alignSelf: 'flex-end', backgroundColor: c.acc, color: c.bg } : { backgroundColor: c.card, color: c.ink }]}>{m.text}</Text>
              ))}
              <View style={s.wrap}>
                {QUESTIONS.map(([q, a]) => (
                  <Pressable key={q} accessibilityRole="button" onPress={() => setChat((old) => [...old, { me: true, text: q }, { text: a }])} style={[s.ask, { borderColor: c.line, backgroundColor: c.card }]}>
                    <Text style={{ color: c.ink, fontSize: 13 }}>{q}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </View>
          <Text style={[s.mono, { color: c.mut, marginTop: 32 }]}>Ritika Kalal · Bengaluru, India</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { width: '100%', maxWidth: 1040, alignSelf: 'center', paddingHorizontal: 22 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 60 },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  navItem: { paddingHorizontal: 10, paddingVertical: 8 },
  icon: { width: 38, height: 40, alignItems: 'center', justifyContent: 'center' },
  hero: { paddingVertical: 48, gap: 40 },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 600 },
  photoRing: { alignItems: 'center' },
  section: { paddingVertical: 44 },
  heading: { marginBottom: 24, gap: 4 },
  mono: { fontFamily: MONO, fontSize: 13 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 11, paddingVertical: 5 },
  button: { borderWidth: 1.5, borderRadius: 99, paddingHorizontal: 24, paddingVertical: 13 },
  tab: { borderWidth: 1, borderRadius: 99, paddingHorizontal: 16, paddingVertical: 10 },
  card: { borderWidth: 1, borderRadius: 18, padding: 22, gap: 14 },
  talk: { borderWidth: 1, borderRadius: 28, padding: 22, gap: 28 },
  way: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderRadius: 14, padding: 14 },
  chat: { borderRadius: 20, padding: 16, gap: 10 },
  msg: { alignSelf: 'flex-start', maxWidth: '88%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, lineHeight: 21, overflow: 'hidden' },
  ask: { borderWidth: 1, borderRadius: 99, paddingHorizontal: 13, paddingVertical: 8 },
});
