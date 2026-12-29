// Appwrite Configuration - Smart Ujenzi TZ
const client = new Appwrite.Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject('6b34109300049b0b8dc1'); // Project ID yako

const databases = new Appwrite.Databases(client);
const DB_ID = '6b3410b2002cee747ee4'; // Database ID yako

// Table IDs (Kutoka kwenye URLs ulizonipa)
const TABLE_USERS = '6b341257001280d14a40';
const TABLE_ESTIMATES = '6b341455001c527556e2';
const TABLE_PAYMENTS = '6b3416a9001af02bda73';

// Function kuhifadhi hesabu
async function saveEstimate(data) {
    try {
        const response = await databases.createDocument(
            DB_ID, TABLE_ESTIMATES, Appwrite.ID.unique(), {
                length: data.length, width: data.width, rooms: data.rooms,
                totalCost: data.totalCost, createdAt: new Date().toISOString()
            }
        );
        console.log("✅ Imehifadhiwa kwenye Database:", response);
        return response;
    } catch (error) {
        console.error("❌ Error ya Database:", error);
    }
}
