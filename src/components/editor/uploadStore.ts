/**
 * Files the user adds to the editor, kept in the browser (IndexedDB) so they
 * survive a reload. Nothing is sent to the server.
 */

const DB_NAME = "getmfoni-editor";
const STORE = "uploads";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = action(db.transaction(STORE, mode).objectStore(STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
}

export function saveUpload(id: string, file: Blob) {
  return run("readwrite", (store) => store.put(file, id));
}

export function loadUpload(id: string): Promise<Blob | undefined> {
  return run("readonly", (store) => store.get(id) as IDBRequest<Blob | undefined>);
}
