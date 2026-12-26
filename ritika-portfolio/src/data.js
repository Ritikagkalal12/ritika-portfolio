// Put your real details here. Empty links scroll to the contact section.
export const LINKS = { email: 'ritikagkalal12@gmail.com', linkedin: 'https://www.linkedin.com/in/ritika-kalal-2271081a5?', github:  'https://github.com/ritikakalal12' };

export const ROLES = ['Frontend Developer', 'React Native Developer', 'iOS and Android Apps', 'React for the Web'];
export const ABOUT_SKILLS = ['React Native', 'React', 'TypeScript', 'JavaScript', 'Redux', 'Context API'];

export const EXPERIENCE = {
  Development: ['Develop React Native applications for EV charging products.', 'Built features such as maps, slot booking, booking management and transaction history.'],
  Integrations: ['Connected apps to hardware over Bluetooth Low Energy, including firmware updates.', 'Worked with REST APIs and a FastAPI backend.', 'Set up push and local notifications on iOS and Android.'],
  Release: ['Handled native iOS and Android configuration.', 'Published apps to Google Play and the Apple App Store.'],
};

export const PROJECTS = [
  {
    name: 'PiCharge / EVCL', status: 'Released', kind: 'EV charging', tools: 'React Native · iOS and Android',
    about: 'PiCharge / EVCL is a set of mobile apps for electric vehicle charging, covering both a portable charger and a commercial charger. The apps connect drivers with charging hardware and backend services, and bring finding a charger, booking a slot and reviewing past transactions into one place. I worked on them in React Native for Android and iOS.',
    work: [['Commercial features', 'Maps, slot booking, booking and subscription management, and transaction history.'], ['Maps', 'Native setup on Android and iOS.'], ['Notifications', 'Unified push and local notifications on both platforms, including Android 13+ permissions.'], ['Interaction design', 'A custom pull-to-refresh animation for Bluetooth device data.']],
    challenge: 'Making firmware updates over Bluetooth more reliable on iOS, using service discovery, retries, reconnect recovery and adaptive data pacing.',
    stack: ['React Native', 'BLE', 'FastAPI', 'Maps'],
  },
  {
    name: 'iSafetyPatrol', status: 'Released', kind: 'Connected device', tools: 'React Native · Bluetooth · Native',
    about: 'iSafetyPatrol is a client application that pairs a phone with a hardware device over Bluetooth Low Energy. It lets users work with the device directly from the app, including retrieving its data and updating its firmware without cables. I worked across the React Native app and the native iOS and Android layers, through to release on both app stores.',
    work: [['Device communication', 'Bluetooth Low Energy connection between app and device.'], ['Firmware', 'Over-the-air updates from the phone.'], ['Device operations', 'Data extraction, data erase and recalibration.'], ['Release', 'Native iOS and Android work, published to the App Store and Google Play.']],
    stack: ['React Native', 'BLE', 'OTA', 'iOS', 'Android'],
  },
  {
    name: 'Personal portfolio', status: 'Personal', kind: 'Mobile and web', tools: 'React Native · Expo',
    about: 'A personal portfolio that brings together my experience, projects and skills in one clear, responsive app. It runs on iOS, Android and the web from a single codebase.',
    work: [['Cross-platform', 'One codebase for mobile and web.'], ['Interaction', 'A chat-style contact panel, tabbed experience and light and dark mode.'], ['Responsive', 'The layout adapts to phones, tablets and laptops.']],
    stack: ['React Native', 'Expo', 'JavaScript'],
  },
];

export const SKILLS = {
  'Frontend and mobile': ['React Native', 'React', 'TypeScript', 'JavaScript', 'Redux', 'CSS', 'Figma'],
  'APIs and data': ['REST', 'JWT', 'FastAPI', 'PostgreSQL', 'MySQL', 'MongoDB', 'Swagger'],
  'Devices and delivery': ['BLE', 'OTA', 'OCPP', 'Fastlane', 'Bitbucket Pipelines', 'Git', 'Postman'],
};

export const QUESTIONS = [
  ['What do you build?', 'React Native for iOS and Android, React for the web, plus Bluetooth device integration.'],
  ['How much experience?', '3+ years of React Native, as a Software Engineer since February 2023.'],
  ['Open to relocate?', "Yes. I'm open to the USA, Germany, Australia and Singapore, and I will need visa sponsorship."],
  ['How to reach you?', "Use the email or LinkedIn details in this section. I'd be glad to hear from you."],
];
