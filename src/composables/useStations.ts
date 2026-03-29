import { ref, onMounted, onUnmounted } from 'vue';
import { 
  collection, doc, setDoc, deleteDoc, updateDoc, 
  onSnapshot, serverTimestamp, query, orderBy, addDoc 
} from 'firebase/firestore';
import { db } from '../firebase';

export interface Station {
  id?: string;
  name: string;
  hourlyRate: number;
  status: 'Available' | 'Busy';
  startTime?: any;
  sessionType?: 'Single' | 'Multi';
}

export interface Session {
  id?: string;
  stationId: string;
  stationName: string;
  startTime: any;
  endTime: any;
  durationMinutes: number;
  totalCost: number;
  sessionType: 'Single' | 'Multi';
}

export function useStations() {
  const stations = ref<Station[]>([]);
  const sessions = ref<Session[]>([]);
  
  let unsubscribeStations: (() => void) | null = null;
  let unsubscribeSessions: (() => void) | null = null;

  const initRealtime = () => {
    // Listen to stations
    const qStations = query(collection(db, 'stations'), orderBy('name', 'asc'));
    unsubscribeStations = onSnapshot(qStations, (snapshot) => {
      stations.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Station));
    });

    // Listen to history
    const qSessions = query(collection(db, 'sessions'), orderBy('endTime', 'desc'));
    unsubscribeSessions = onSnapshot(qSessions, (snapshot) => {
      sessions.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Session));
    });
  };

  const cleanup = () => {
    if (unsubscribeStations) unsubscribeStations();
    if (unsubscribeSessions) unsubscribeSessions();
  };

  // Station Management
  const addStation = async (name: string, hourlyRate: number) => {
    const newStationRef = doc(collection(db, 'stations'));
    await setDoc(newStationRef, {
      name,
      hourlyRate,
      status: 'Available',
      startTime: null,
      sessionType: null
    });
  };

  const updateStation = async (id: string, name: string, hourlyRate: number) => {
    const stationRef = doc(db, 'stations', id);
    await updateDoc(stationRef, { name, hourlyRate });
  };

  const deleteStation = async (id: string) => {
    const stationRef = doc(db, 'stations', id);
    await deleteDoc(stationRef);
  };

  // Business Logic
  const startSession = async (stationId: string, sessionType: 'Single' | 'Multi') => {
    const stationRef = doc(db, 'stations', stationId);
    await updateDoc(stationRef, {
      status: 'Busy',
      startTime: serverTimestamp(),
      sessionType
    });
  };

  const stopSession = async (station: Station) => {
    if (!station.id || !station.startTime) return;
    
    // Calculate total cost
    const endTimeObj = new Date();
    // Assuming startTime is a Firestore Timestamp
    const startTimeObj = station.startTime?.toDate ? station.startTime.toDate() : new Date(station.startTime);
    const durationMs = endTimeObj.getTime() - startTimeObj.getTime();
    
    // We'll enforce a minimum 1 minute duration to avoid div by zero or 0 cost errors depending on rules
    let durationMinutes = Math.max(0, durationMs / (1000 * 60));
    
    const totalCost = (durationMinutes / 60) * station.hourlyRate;
    
    // 1. Create session document
    await addDoc(collection(db, 'sessions'), {
      stationId: station.id,
      stationName: station.name,
      startTime: station.startTime,
      endTime: serverTimestamp(),
      durationMinutes,
      totalCost,
      sessionType: station.sessionType || 'Single'
    });

    // 2. Clear station
    const stationRef = doc(db, 'stations', station.id);
    await updateDoc(stationRef, {
      status: 'Available',
      startTime: null,
      sessionType: null
    });
  };

  return {
    stations,
    sessions,
    initRealtime,
    cleanup,
    addStation,
    updateStation,
    deleteStation,
    startSession,
    stopSession
  };
}
