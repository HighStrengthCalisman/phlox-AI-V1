
import { doc, getDoc, setDoc, updateDoc, arrayUnion, increment } from 'firebase/firestore';
import { db } from './firebase';
import type { User } from 'firebase/auth';
import type { UserProfile } from './types';

export async function createUserProfile(user: User): Promise<UserProfile> {
  const userRef = doc(db, 'credits', user.uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    // User profile already exists, return it
    return userSnap.data() as UserProfile;
  }

  const userProfile: UserProfile = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    credits: 100, // Starting credits
    purchasedNotes: [],
    purchasedTemplates: [],
    purchasedCourses: [],
    selectedSkills: [],
  };
  await setDoc(userRef, userProfile);
  return userProfile;
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const userRef = doc(db, 'credits', uid);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    return userSnap.data() as UserProfile;
  }
  return null;
}

export async function updateUserSkills(uid: string, skills: string[]): Promise<void> {
  const userRef = doc(db, 'credits', uid);
  await updateDoc(userRef, {
    selectedSkills: skills,
  });
}

export async function spendCredits(uid: string, amount: number): Promise<{ success: boolean; message: string }> {
  const userRef = doc(db, 'credits', uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    return { success: false, message: 'User not found.' };
  }

  const userProfile = userSnap.data() as UserProfile;

  if (userProfile.credits < amount) {
    return { success: false, message: 'Insufficient credits.' };
  }

  await updateDoc(userRef, {
    credits: increment(-amount),
  });

  return { success: true, message: 'Purchase successful.' };
}

export async function addCredits(uid: string, amount: number): Promise<{ success: boolean; message: string }> {
  const userRef = doc(db, 'credits', uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    return { success: false, message: 'User not found.' };
  }

  await updateDoc(userRef, {
    credits: increment(amount),
  });

  return { success: true, message: 'Credits added successfully.' };
}


export async function addPurchasedItem(uid: string, itemId: string, itemType: 'note' | 'template' | 'course'): Promise<void> {
  const userRef = doc(db, 'credits', uid);
  const fieldMap = {
    note: 'purchasedNotes',
    template: 'purchasedTemplates',
    course: 'purchasedCourses'
  };
  const field = fieldMap[itemType];
  await updateDoc(userRef, {
    [field]: arrayUnion(itemId)
  });
}
