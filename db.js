// Tiny wrapper around Firestore (lite build): publish, list and read brackets.
import {firebaseConfig} from './config.js';
const V='10.14.1';
let P=null;
export const ready=!!firebaseConfig;
function conn(){
  if(!firebaseConfig)return Promise.reject(new Error('Firebase is not connected yet.'));
  return P||(P=(async()=>{
    const {initializeApp}=await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const fs=await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore-lite.js`);
    return {fs,d:fs.getFirestore(initializeApp(firebaseConfig))};
  })());
}
export async function publish(data){
  const {fs,d}=await conn();
  const ref=await fs.addDoc(fs.collection(d,'brackets'),{...data,created:fs.serverTimestamp()});
  return ref.id;
}
export async function list(){
  const {fs,d}=await conn();
  const snap=await fs.getDocs(fs.query(fs.collection(d,'brackets'),fs.orderBy('created','desc'),fs.limit(300)));
  return snap.docs.map(x=>({id:x.id,...x.data()}));
}
export async function get(id){
  const {fs,d}=await conn();
  const x=await fs.getDoc(fs.doc(d,'brackets',id));
  return x.exists()?{id:x.id,...x.data()}:null;
}
