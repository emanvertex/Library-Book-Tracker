import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { addDays, startOfDay } from '../utils/dates';
import { cancelReminder, scheduleDueReminder } from '../services/notifications';

export type Book = {
  id: string;
  title: string;
  author: string;
  issuedAt: number;
  dueAt: number;
  returned: boolean;
  notificationId: string | null;
  reminderAt: number | null;
};

const STORAGE_KEY = 'library_books';

type BooksContextType = {
  books: Book[];
  loading: boolean;
  loaded: boolean;
  error: string;
  reload: () => Promise<void>;
  addBook: (title: string, author: string, loanDays: number) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  markReturned: (id: string) => Promise<void>;
};

const BooksContext = createContext<BooksContextType | null>(null);

export function BooksProvider({ children }: { children: ReactNode }) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false); // true only after a successful read
  const [error, setError] = useState('');

  // READ: once, when the app opens
  async function reload() {
    setLoading(true);
    setError('');
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      setBooks(raw ? JSON.parse(raw) : []);
      setLoaded(true);
    } catch (e) {
      console.error('Read failed', e);
      setError('Could not load your books.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reload();
  }, []);

  // SAVE: every time the books change (but never before the first successful read)
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(books)).catch((e) => {
      console.error('Save failed', e);
      setError('Could not save your changes.');
    });
  }, [books, loaded]);

  async function addBook(title: string, author: string, loanDays: number) {
    const issuedAt = startOfDay(Date.now());
    const dueAt = addDays(issuedAt, loanDays);
    const reminder = await scheduleDueReminder(title, dueAt);
    const book: Book = {
      id: String(Date.now()),
      title,
      author,
      issuedAt,
      dueAt,
      returned: false,
      notificationId: reminder ? reminder.id : null,
      reminderAt: reminder ? reminder.at : null,
    };
    setBooks((prev) => [book, ...prev]);
  }

  async function deleteBook(id: string) {
    const book = books.find((b) => b.id === id);
    await cancelReminder(book?.notificationId);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }

  async function markReturned(id: string) {
    const book = books.find((b) => b.id === id);
    await cancelReminder(book?.notificationId);
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, returned: true, notificationId: null, reminderAt: null }
          : b
      )
    );
  }

  return (
    <BooksContext.Provider
      value={{ books, loading, loaded, error, reload, addBook, deleteBook, markReturned }}
    >
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  const ctx = useContext(BooksContext);
  if (!ctx) throw new Error('useBooks must be used inside BooksProvider');
  return ctx;
}
