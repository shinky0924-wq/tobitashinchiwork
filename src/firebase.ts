import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  setDoc,
  doc,
  getDoc,
  getDocFromServer,
  query,
  orderBy,
  limit,
  deleteDoc,
  updateDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import config from '../firebase-applet-config.json';
import { BlogArticle } from './blogData';
import { SiteContent } from './siteContent';

const app = getApps().length === 0 ? initializeApp(config) : getApp();

// Explicitly bind to the newly provisioned Firestore database ID
export const db = getFirestore(app, config.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let quotaExceededDetected = false;

function isQuotaExceededError(error: unknown): boolean {
  if (!error) return false;
  const msg = error instanceof Error ? error.message : String(error);
  const code = (error as { code?: string })?.code;
  return (
    code === 'resource-exhausted' ||
    msg.toLowerCase().includes('quota limit exceeded') ||
    msg.toLowerCase().includes('quota exceeded') ||
    msg.toLowerCase().includes('resource_exhausted')
  );
}

export function isFirestoreQuotaExceeded(): boolean {
  if (quotaExceededDetected) return true;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      if (window.sessionStorage.getItem('firestore_quota_exceeded') === 'true') {
        quotaExceededDetected = true;
        return true;
      }
    }
  } catch {
    // ignore
  }
  return false;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  if (isQuotaExceededError(error)) {
    quotaExceededDetected = true;
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.setItem('firestore_quota_exceeded', 'true');
      }
    } catch {
      // ignore
    }
  }
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (typeof window === 'undefined' || isFirestoreQuotaExceeded()) return;
  try {
    await getDocFromServer(doc(db, 'cms', 'site'));
  } catch (error) {
    if (isQuotaExceededError(error)) {
      quotaExceededDetected = true;
      try {
        window.sessionStorage?.setItem('firestore_quota_exceeded', 'true');
      } catch {
        // ignore
      }
      return;
    }
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

// Firebase Auth helpers for Admin Panel (Google Sign-In via popup)
export async function signInAdminWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}

export function subscribeAdminAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export interface ConsultationSubmission {
  id?: string;
  name: string;
  age: string;
  contact: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'contacted';
  source: 'website';
}

function formatCreatedAt(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return new Date().toISOString();
}

export async function submitConsultation(
  submission: Omit<ConsultationSubmission, 'createdAt' | 'status' | 'source'>
) {
  const path = 'consultations';
  try {
    const colRef = collection(db, path);
    const docRef = await addDoc(colRef, {
      name: String(submission.name || '').trim().slice(0, 100),
      age: String(submission.age || '').trim().slice(0, 20),
      contact: String(submission.contact || '').trim().slice(0, 200),
      message: String(submission.message || '').trim().slice(0, 5000),
      createdAt: serverTimestamp(),
      status: 'unread',
      source: 'website',
    });
    return { success: true, id: docRef.id };
  } catch (e) {
    handleFirestoreError(e, OperationType.CREATE, path);
  }
}

export async function getConsultations(): Promise<ConsultationSubmission[]> {
  if (isFirestoreQuotaExceeded() || !auth.currentUser) {
    return [];
  }
  const path = 'consultations';
  try {
    const colRef = collection(db, path);
    const q = query(colRef, orderBy('createdAt', 'desc'), limit(100));
    const snapshot = await getDocs(q);
    const submissions: ConsultationSubmission[] = [];
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      submissions.push({
        id: docSnap.id,
        name: String(data.name ?? ''),
        age: String(data.age ?? ''),
        contact: String(data.contact ?? ''),
        message: String(data.message ?? ''),
        createdAt: formatCreatedAt(data.createdAt),
        status: (data.status as ConsultationSubmission['status']) || 'unread',
        source: 'website',
      });
    });
    return submissions;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.LIST, path);
    } catch {
      return [];
    }
  }
}

export async function updateConsultationStatus(
  id: string,
  status: 'unread' | 'read' | 'contacted'
): Promise<boolean> {
  const path = `consultations/${id}`;
  try {
    const docRef = doc(db, 'consultations', id);
    await updateDoc(docRef, { status });
    return true;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.UPDATE, path);
    } catch {
      return false;
    }
  }
}

export async function deleteConsultation(id: string): Promise<boolean> {
  const path = `consultations/${id}`;
  try {
    const docRef = doc(db, 'consultations', id);
    await deleteDoc(docRef);
    return true;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.DELETE, path);
    } catch {
      return false;
    }
  }
}

export async function saveBlogArticlesToFirestore(articles: BlogArticle[]): Promise<boolean> {
  if (isFirestoreQuotaExceeded()) {
    return false;
  }
  const path = 'cms/blog';
  try {
    const docRef = doc(db, 'cms', 'blog');
    await setDoc(docRef, {
      articles: articles.slice(0, 300),
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.WRITE, path);
    } catch {
      return false;
    }
  }
}

export async function getBlogArticlesFromFirestore(): Promise<BlogArticle[] | null> {
  if (isFirestoreQuotaExceeded()) {
    return null;
  }
  const path = 'cms/blog';
  try {
    const docRef = doc(db, 'cms', 'blog');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return (data.articles as BlogArticle[]) ?? null;
    }
    return null;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.GET, path);
    } catch {
      return null;
    }
  }
}

export async function saveSiteContentToFirestore(content: SiteContent): Promise<boolean> {
  if (isFirestoreQuotaExceeded()) {
    return false;
  }
  const path = 'cms/site';
  try {
    const docRef = doc(db, 'cms', 'site');
    await setDoc(docRef, {
      content,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.WRITE, path);
    } catch {
      return false;
    }
  }
}

export async function getSiteContentFromFirestore(): Promise<SiteContent | null> {
  if (isFirestoreQuotaExceeded()) {
    return null;
  }
  const path = 'cms/site';
  try {
    const docRef = doc(db, 'cms', 'site');
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return (data.content as SiteContent) ?? null;
    }
    return null;
  } catch (e) {
    try {
      handleFirestoreError(e, OperationType.GET, path);
    } catch {
      return null;
    }
  }
}
