
'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getParticipants, setParticipants } from './data';
import { Participant } from './definitions';
import Papa from 'papaparse';

// Helper to parse pipe-separated string into an array of strings, and clean them up.
const pipeSeparatedStringToArray = z.string().transform((val) =>
  val
    ? val
        .split('|')
        .map((s) => s.replace(/\[Skill Badge\]/g, '').trim())
        .filter(Boolean)
    : []
);

// This schema defines the expected data structure after mapping from CSV headers.
const CsvEntrySchema = z.object({
  name: z.string().trim().min(1, { message: 'Name cannot be empty' }),
  email: z.string().email(),
  // Coerce to number, default to 0 if NaN, and ensure it's a non-negative integer.
  badgesCompleted: z.coerce.number().default(0).transform(val => Math.max(0, Math.floor(val))),
  completedBadgeNames: pipeSeparatedStringToArray.optional().default([]),
  arcadeScore: z.coerce.number().default(0).transform(val => Math.max(0, Math.floor(val))),
  completedGameNames: pipeSeparatedStringToArray.optional().default([]),
  // Handle various "truthy" strings for credits redeemed.
  creditsRedeemed: z.string().transform(val => ['yes', 'true', '1', 'redeemed'].includes(val.trim().toLowerCase())).default('false'),
  allBadgesAndGamesCompleted: z.string().transform(val => ['yes', 'true', '1'].includes(val.trim().toLowerCase())).default('false'),
});

// Maps the complex CSV headers to the simpler keys used in our schema.
const HEADER_MAPPING: { [key: string]: keyof z.infer<typeof CsvEntrySchema> } = {
  'User Name': 'name',
  'User Email': 'email',
  '# of Skill Badges Completed': 'badgesCompleted',
  'Names of Completed Skill Badges': 'completedBadgeNames',
  '# of Arcade Games Completed': 'arcadeScore',
  'Names of Completed Arcade Games': 'completedGameNames',
  'Access Code Redemption Status': 'creditsRedeemed',
  'All Skill Badges & Games Completed': 'allBadgesAndGamesCompleted',
};

export async function uploadCsv(prevState: any, formData: FormData) {
  const file = formData.get('csvFile') as File;
  if (!file || file.size === 0) {
    return { message: 'Please select a CSV file.' };
  }

  const text = await file.text();
  const cleanedText = text.trim().replace(/^\uFEFF/, '');

  try {
    const parseResult = await new Promise<{ data: any[], errors: Papa.ParseError[] }>((resolve) => {
      Papa.parse(cleanedText, {
        header: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.trim(),
        complete: (results) => resolve(results),
        error: (error) => resolve({ data: [], errors: [error] }),
      });
    });

    if (parseResult.errors.length > 0) {
      console.error('CSV parsing error:', parseResult.errors);
      return { message: 'Failed to parse the CSV file. Please check the file format.' };
    }
    
    let errorCount = 0;
    const newParticipants: Omit<Participant, 'id' | 'rank' | 'totalScore'>[] = [];
    
    for (const row of parseResult.data as any[]) {
      const mappedRow: { [key: string]: any } = {};
      for (const csvHeader in HEADER_MAPPING) {
        if (row[csvHeader] !== undefined) {
          const schemaKey = HEADER_MAPPING[csvHeader];
          mappedRow[schemaKey] = row[csvHeader];
        }
      }

      const parsed = CsvEntrySchema.safeParse(mappedRow);
      
      if (parsed.success) {
        newParticipants.push(parsed.data as any);
      } else {
        errorCount++;
        console.warn('Skipping invalid CSV row:', row, parsed.error.flatten());
      }
    }

    if (newParticipants.length === 0) {
      return { message: `Successfully processed file, but no new valid participant data was found. ${errorCount > 0 ? `${errorCount} rows were skipped due to formatting errors.` : ''}` };
    }
    
    const updatedParticipants = await setParticipants(newParticipants);

    revalidatePath('/');
    revalidatePath('/leaderboard');
    updatedParticipants.forEach(p => revalidatePath(`/profile/${p.id}`));
    
    return { message: `Successfully uploaded and processed ${newParticipants.length} participants. ${errorCount > 0 ? `${errorCount} invalid rows were skipped.` : ''}` };

  } catch (error: any) {
    console.error('CSV processing failed:', error);
    return { message: error.message || 'An unexpected error occurred during CSV processing.' };
  }
}


export async function recalculateRanksAction() {
  try {
    // Fetch all existing participants.
    const currentParticipants = await getParticipants();

    // The setParticipants function contains the ranking logic.
    // By passing the existing data to it, we trigger a re-calculation.
    const updatedParticipants = await setParticipants(currentParticipants);

    // Revalidate all relevant paths to reflect the changes.
    revalidatePath('/');
    revalidatePath('/leaderboard');
    updatedParticipants.forEach((p) => revalidatePath(`/profile/${p.id}`));
    
    return { message: 'Successfully recalculated all participant scores and ranks.' };
  } catch (error) {
    console.error(error);
    return { message: 'Failed to recalculate ranks.' };
  }
}
