# **App Name**: Google Cloud Study Jam Leaderboard

## Core Features:

- Admin CSV Upload: Secure admin portal to upload participant data via CSV. Parses student names, badge counts, arcade scores, and credit redemption status, storing structured data in Firestore.
- Real-time Leaderboard: Displays a dynamic, real-time leaderboard that updates as data changes, showing rank, name, skill badges, arcade games, and credit status. Implements sorting and filtering.
- Rank Movement Indicators: Visual cues (arrows) to indicate rank changes since the previous day, with tooltips showing the number of positions moved. Refreshes on admin-initiated syncs.
- Detailed Profile Pages: Individual profile pages with personal data (name, email), ranks, badges, and game progress. The LLM tool generates a personalized message based on the user's performance.
- Automated Rank Recalculation: Functionality for admins to trigger rank recalculation and rank movement updates based on total badges and arcade games completed. Persists data to Firestore.
- Home Dashboard Summary: Overview dashboard with summary cards for total participants, badges completed, arcade games, and credits redeemed, highlighting the top performer of the day.
- Data synchronization: Functionality to synchronize the leaderboard based on uploaded csv content and store participants data into a Firestore collection

## Style Guidelines:

- Primary color: Strong blue (#4285F4), echoing Google's branding and evoking reliability and competence.
- Background color: Very light blue (#E8F0FE), creating a clean, modern, and non-distracting backdrop.
- Accent color: Muted green (#34A853), complementing the primary blue with a hint of progress and achievement; suitable for positive indicators and CTAs.
- Headline font: 'Space Grotesk' (sans-serif) for titles and prominent UI elements, offering a modern, tech-forward aesthetic. Body font: 'Inter' (sans-serif) for readability in longer text blocks.
- Material Design icons for a consistent and recognizable visual language.
- Floating cards and subtle shadows to create depth and a glassmorphism effect.
- Framer Motion for smooth transitions, rank updates, and dropdown interactions. Lottie animations for gamified celebrations and progress rewards.