import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  ContactSubmission,
  PublicContentPayload,
  QuoteInquiry,
  SubmissionResponse,
} from '../types/api';

const CHUNK_RAW_BYTES = 420_000;

function uint8ArrayToBase64(bytes: Uint8Array): string {
  const step = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += step) {
    const slice = bytes.subarray(i, Math.min(i + step, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toIsoTimestamp(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value && typeof (value as { toDate?: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

function sanitizeFilename(rawName: string): string {
  const base = rawName.split(/[/\\]/).pop() || 'attachment';
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 250) || 'attachment.bin';
}

function makeDocId(prefix: string): string {
  const raw =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  return `${prefix}_${raw}`;
}

export async function submitQuoteToFirestore(
  fields: {
    fullName: string;
    email: string;
    companyName?: string;
    service: string;
    description: string;
    budget?: string;
    deadline?: string;
  },
  attachmentFile: File | null
): Promise<SubmissionResponse> {
  const quoteId = makeDocId('qt');
  const docPath = `quotes/${quoteId}`;

  const trimmedCompany = fields.companyName?.trim() || '';
  const trimmedBudget = fields.budget?.trim() || '';
  const trimmedDeadline = fields.deadline?.trim() || '';

  const basePayload: Record<string, unknown> = {
    id: quoteId,
    fullName: fields.fullName.trim(),
    email: fields.email.trim(),
    requestedService: fields.service.trim(),
    description: fields.description.trim(),
    hasAttachment: Boolean(attachmentFile),
    emailDelivered: false,
    emailProvider: 'Cloud Firestore',
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (trimmedCompany) basePayload.companyName = trimmedCompany;
  if (trimmedBudget) basePayload.budget = trimmedBudget;
  if (trimmedDeadline) basePayload.deadline = trimmedDeadline;

  try {
    if (attachmentFile) {
      const buffer = await attachmentFile.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      const encodedChunks: string[] = [];
      for (let offset = 0; offset < bytes.length; offset += CHUNK_RAW_BYTES) {
        const slice = bytes.subarray(offset, Math.min(offset + CHUNK_RAW_BYTES, bytes.length));
        encodedChunks.push(uint8ArrayToBase64(slice));
      }

      if (encodedChunks.length === 0 || encodedChunks.length >= 20) {
        return {
          ok: false,
          error: 'Attachment could not be processed. Please ensure file is under 5 MB and non-empty.',
        };
      }

      basePayload.attachmentName = sanitizeFilename(attachmentFile.name || 'attachment');
      basePayload.attachmentMimeType = (
        attachmentFile.type || 'application/octet-stream'
      ).slice(0, 120);
      basePayload.attachmentSizeBytes = attachmentFile.size;
      basePayload.attachmentChunkCount = encodedChunks.length;

      const batch = writeBatch(db);
      batch.set(doc(db, 'quotes', quoteId), basePayload);
      encodedChunks.forEach((chunkPayload, idx) => {
        batch.set(doc(db, 'quotes', quoteId, 'chunks', String(idx)), {
          index: idx,
          chunkPayload,
          createdAt: serverTimestamp(),
        });
      });
      await batch.commit();
    } else {
      await setDoc(doc(db, 'quotes', quoteId), basePayload);
    }

    return {
      ok: true,
      id: quoteId,
      savedToInbox: true,
      emailDelivered: false,
      emailProvider: 'Cloud Firestore',
      emailNotice:
        'Your quote request and attached file have been permanently saved to the PixelForge Cloud Portal for review.',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function submitContactToFirestore(fields: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<SubmissionResponse> {
  const contactId = makeDocId('msg');
  const docPath = `contacts/${contactId}`;

  try {
    await setDoc(doc(db, 'contacts', contactId), {
      id: contactId,
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
      emailDelivered: false,
      emailProvider: 'Cloud Firestore',
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      ok: true,
      id: contactId,
      savedToInbox: true,
      emailDelivered: false,
      emailProvider: 'Cloud Firestore',
      emailNotice:
        'Your message has been permanently saved to the PixelForge Cloud Portal for review.',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function fetchAdminInquiriesFromFirestore(): Promise<{
  quotes: QuoteInquiry[];
  contacts: ContactSubmission[];
}> {
  let quoteDocs;
  try {
    const q = query(collection(db, 'quotes'), orderBy('createdAt', 'desc'), limit(100));
    quoteDocs = await getDocs(q);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'quotes');
  }

  let contactDocs;
  try {
    const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'), limit(100));
    contactDocs = await getDocs(q);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'contacts');
  }

  const quotes: QuoteInquiry[] = quoteDocs.docs.map((snap) => {
    const d = snap.data();
    const hasAttachment = Boolean(d.hasAttachment);
    return {
      id: String(d.id || snap.id),
      fullName: String(d.fullName || ''),
      email: String(d.email || ''),
      companyName: d.companyName ? String(d.companyName) : undefined,
      service: String(d.requestedService || d.service || ''),
      description: String(d.description || ''),
      budget: d.budget ? String(d.budget) : undefined,
      deadline: d.deadline ? String(d.deadline) : undefined,
      attachment: hasAttachment
        ? {
            originalName: String(d.attachmentName || 'attachment'),
            mimeType: String(d.attachmentMimeType || 'application/octet-stream'),
            sizeBytes: Number(d.attachmentSizeBytes || 0),
            chunkCount: Number(d.attachmentChunkCount || 0),
            storageSource: 'firestore',
          }
        : undefined,
      emailDelivered: Boolean(d.emailDelivered),
      emailProvider: String(d.emailProvider || 'Cloud Firestore'),
      status: (d.status as 'new' | 'reviewed' | 'archived') || 'new',
      createdAt: toIsoTimestamp(d.createdAt),
      source: 'firestore',
    };
  });

  const contacts: ContactSubmission[] = contactDocs.docs.map((snap) => {
    const d = snap.data();
    return {
      id: String(d.id || snap.id),
      name: String(d.name || ''),
      email: String(d.email || ''),
      subject: String(d.subject || ''),
      message: String(d.message || ''),
      emailDelivered: Boolean(d.emailDelivered),
      emailProvider: String(d.emailProvider || 'Cloud Firestore'),
      status: (d.status as 'new' | 'reviewed' | 'archived') || 'new',
      createdAt: toIsoTimestamp(d.createdAt),
      source: 'firestore',
    };
  });

  return { quotes, contacts };
}

export async function downloadQuoteAttachmentFromFirestore(
  quoteId: string,
  originalName: string,
  mimeType?: string
): Promise<void> {
  const path = `quotes/${quoteId}/chunks`;
  let snap;
  try {
    const q = query(collection(db, 'quotes', quoteId, 'chunks'), orderBy('index', 'asc'), limit(25));
    snap = await getDocs(q);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }

  if (snap.empty) {
    throw new Error('Attachment chunks were not found in Cloud Firestore.');
  }

  const arrays = snap.docs.map((docSnap) => {
    const chunkPayload = String(docSnap.data().chunkPayload || '');
    return base64ToUint8Array(chunkPayload);
  });

  const blobParts: BlobPart[] = arrays.map((arr) => {
    const copy = new Uint8Array(arr.byteLength);
    copy.set(arr);
    return copy.buffer;
  });

  const blob = new Blob(blobParts, {
    type: mimeType || 'application/octet-stream',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = originalName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export async function updateQuoteStatusInFirestore(
  id: string,
  status: 'new' | 'reviewed' | 'archived'
): Promise<void> {
  try {
    await updateDoc(doc(db, 'quotes', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `quotes/${id}`);
  }
}

export async function updateContactStatusInFirestore(
  id: string,
  status: 'new' | 'reviewed' | 'archived'
): Promise<void> {
  try {
    await updateDoc(doc(db, 'contacts', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `contacts/${id}`);
  }
}

export async function deleteQuoteFromFirestore(id: string, chunkCount = 0): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (let i = 0; i < chunkCount; i += 1) {
      batch.delete(doc(db, 'quotes', id, 'chunks', String(i)));
    }
    batch.delete(doc(db, 'quotes', id));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `quotes/${id}`);
  }
}

export async function deleteContactFromFirestore(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'contacts', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `contacts/${id}`);
  }
}

export async function fetchSiteContentFromFirestore(): Promise<PublicContentPayload | null> {
  try {
    const snap = await getDoc(doc(db, 'site_content', 'bundle'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      settings: d.settings,
      services: Array.isArray(d.services) ? d.services : [],
      portfolio: Array.isArray(d.portfolio) ? d.portfolio : [],
      blogPosts: Array.isArray(d.blogPosts) ? d.blogPosts : [],
      testimonials: Array.isArray(d.testimonials) ? d.testimonials : [],
      faqs: Array.isArray(d.faqs) ? d.faqs : [],
    };
  } catch (error) {
    console.warn('Site content Firestore read fallback:', error);
    return null;
  }
}

export async function saveSiteContentToFirestore(payload: PublicContentPayload): Promise<void> {
  try {
    await setDoc(doc(db, 'site_content', 'bundle'), {
      settings: payload.settings,
      services: payload.services,
      portfolio: payload.portfolio,
      blogPosts: payload.blogPosts,
      testimonials: payload.testimonials,
      faqs: payload.faqs,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'site_content/bundle');
  }
}
