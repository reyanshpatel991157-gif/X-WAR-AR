# X War AR ko app banana

## 1. Firebase (player record ke liye, free plan)
1. console.firebase.google.com par project banao.
2. Build > Authentication > Sign-in method: "Anonymous" aur "Email/Password" dono chalu karo.
3. Authentication > Users > Add user: apni email aur password daalo. Uski "User UID" copy karo.
4. Build > Firestore Database > Create database (production mode).
5. Firestore > Rules: firestore.rules ka poora text paste karo, APNA_ADMIN_UID ki jagah apni UID daalo, Publish.
6. Project settings > Your apps > Web (</>) : jo values milein, unhe config.js mein daalo.

## 2. Online daalo
1. github.com par USERNAME.github.io naam ka public repository banao.
2. Is folder ki saari files upload karo (privacy.html mein APNI_EMAIL badal kar).
3. Firebase > Authentication > Settings > Authorized domains mein USERNAME.github.io jodo.

Game: https://USERNAME.github.io/
Player list (sirf aapke login se): https://USERNAME.github.io/admin.html

## 3. App
- Sabse aasan: Chrome mein game kholo > menu > Add to Home screen / Install app.
- Play Store ke liye: pwabuilder.com par game ka link daal kar Android package banao.
  Signing key sambhal kar rakho. Play Console: $25, 18+ umar, aur naye personal account par 12 testers ke saath 14 din ka test.

## Dhyan do
- 6 Player Match is app mein nahi hai.
- Claude wale game ke coins aur level app mein nahi aayenge, app naye sire se shuru hoga.
