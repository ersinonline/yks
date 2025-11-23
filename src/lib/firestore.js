import { db } from '../firebase'
import { doc, setDoc, getDoc, collection, addDoc, query, where, getDocs, updateDoc, deleteDoc } from 'firebase/firestore'

export const userDoc = (uid, path, id) => doc(db, 'users', uid, path, id)
export const userCol = (uid, path) => collection(db, 'users', uid, path)

export const getUserDoc = async (uid, path, id) => {
  const snap = await getDoc(userDoc(uid, path, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export const addUserItem = async (uid, path, data) => {
  const ref = await addDoc(userCol(uid, path), data)
  return ref.id
}

export const listUserItems = async (uid, path, filters=[]) => {
  let q = query(userCol(uid, path), ...filters.map(f=>where(f.field, f.op, f.value)))
  const snap = await getDocs(q)
  return snap.docs.map(d=>({ id: d.id, ...d.data() }))
}

export const updateUserItem = async (uid, path, id, data) => {
  await updateDoc(userDoc(uid, path, id), data)
}

export const deleteUserItem = async (uid, path, id) => {
  await deleteDoc(userDoc(uid, path, id))
}