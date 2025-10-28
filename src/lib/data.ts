
'use server';

import { Participant } from './definitions';
import { initializeFirebase } from '@/firebase';
import {
  collection,
  getDocs,
  doc,
  Firestore,
  writeBatch,
} from 'firebase/firestore';
import { adminDb } from './firebase-admin';

// Helper function to get the Client Firestore database instance
function getClientDb(): Firestore {
  const { firestore } = initializeFirebase();
  if (!firestore) {
    throw new Error('Firestore is not initialized');
  }
  return firestore;
}

export async function getParticipants(): Promise<Participant[]> {
  // Use the admin SDK for reading data on the server to avoid permission issues with rules.
  if (!adminDb) {
    console.error(
      'getParticipants: Admin SDK is not initialized. Returning empty array.'
    );
    return [];
  }
  const participantsCollection = adminDb.collection('participants');
  const snapshot = await participantsCollection.get();
  if (snapshot.empty) {
    return [];
  }
  const participants = snapshot.docs.map((doc) => doc.data() as Participant);
  // Sort by rank as Firestore doesn't guarantee order
  return participants.sort((a, b) => a.rank - b.rank);
}

export async function getParticipantById(
  id: string
): Promise<Participant | undefined> {
  const participants = await getParticipants();
  return participants.find((p) => p.id === id);
}

export async function setParticipants(
  newParticipants: Omit<Participant, 'id' | 'rank' | 'totalScore'>[]
): Promise<Participant[]> {
  if (!adminDb) {
    throw new Error(
      'Firebase Admin SDK is not initialized. Please set the FIREBASE_SERVICE_ACCOUNT_KEY environment variable.'
    );
  }

  const rankedParticipants = calculateRanks(newParticipants);

  const batch = adminDb.batch();
  const participantsCollection = adminDb.collection('participants');

  // Using Admin SDK, which bypasses security rules.
  const existingDocsSnapshot = await participantsCollection.get();
  existingDocsSnapshot.forEach((doc) => {
    batch.delete(doc.ref);
  });

  rankedParticipants.forEach((participant) => {
    const docRef = participantsCollection.doc(participant.id);
    batch.set(docRef, participant);
  });

  await batch.commit();

  return rankedParticipants;
}

export async function getSummary() {
  const currentParticipants = await getParticipants();
  const totalParticipants = currentParticipants.length;
  const totalBadges = currentParticipants.reduce(
    (sum, p) => sum + p.badgesCompleted,
    0
  );
  const totalArcadeScore = currentParticipants.reduce(
    (sum, p) => sum + p.arcadeScore,
    0
  );
  const totalCreditsRedeemed = currentParticipants.filter(
    (p) => p.creditsRedeemed
  ).length;
  const completedAllBadgesCount = currentParticipants.filter(
    (p) => p.allBadgesAndGamesCompleted
  ).length;
  
  const activeParticipants = currentParticipants.filter(p => p.totalScore > 0).length;

  const averageBadges = totalParticipants > 0 ? totalBadges / totalParticipants : 0;
  
  // Assuming completion means completing all badges and games
  const completionRate = totalParticipants > 0 ? (completedAllBadgesCount / totalParticipants) * 100 : 0;
  

  let topPerformer: Participant | null = null;
  if (currentParticipants.length > 0) {
    topPerformer =
      currentParticipants.find((p) => p.rank === 1) ?? currentParticipants[0];
  }
  
  const topFivePerformers = currentParticipants.slice(0, 5);


  return {
    totalParticipants,
    totalBadges,
    totalArcadeScore,
    totalCreditsRedeemed,
    topPerformer,
    topFivePerformers,
    completedAllBadgesCount,
    activeParticipants,
    averageBadges,
    completionRate
  };
}

function calculateRanks(
  newParticipantsData: Omit<Participant, 'id' | 'rank' | 'totalScore'>[]
): Participant[] {
  const processedParticipants = newParticipantsData.map((p, index) => {
    const totalScore = p.badgesCompleted * 10 + p.arcadeScore * 20 + (p.creditsRedeemed ? 5 : 0);
    // Generate a consistent ID based on the participant's email.
    const id = Buffer.from(p.email).toString('base64').replace(/=/g, '');

    return {
      ...p,
      id: id,
      totalScore,
      completedBadgeNames: p.completedBadgeNames || [],
      completedGameNames: p.completedGameNames || [],
    };
  });

  const sortedParticipants = processedParticipants.sort(
    (a, b) => b.totalScore - a.totalScore
  );

  return sortedParticipants.map((p, index) => ({
    ...p,
    rank: index + 1,
  }));
}
