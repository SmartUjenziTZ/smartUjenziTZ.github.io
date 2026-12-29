// Appwrite Configuration
const { Client, Account, Databases, ID } = Appwrite;

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1') // Weka Endpoint yako hapa
    .setProject('YOUR_PROJECT_ID'); // Weka Project ID yako hapa

const account = new Account(client);
const databases = new Databases(client);

// Database IDs (Utazipata kwenye Appwrite Console)
const DB_ID = 'smart_ujenzi_db'; 
const COLLECTION_ESTIMATES = 'estimates';

// Function kuhifadhi hesabu kwenye Database
async function saveEstimateToDB(data) {
    try {
        // Kwanza, hakikisha user ame-login (au tumia anonymous kama ume-setup)
        // Hii ni example ya ku-save data
        const response = await databases.createDocument(
            DB_ID,
            COLLECTION_ESTIMATES,
            ID.unique(),
            {
                length: data.length,
                width: data.width,
                rooms: data.rooms,
                totalCost: data.totalCost,
                date: new Date().toISOString()
            }
        );
        console.log("Saved to DB:", response);
        return response;
    } catch (error) {
        console.error("DB Error:", error);
    }
}
