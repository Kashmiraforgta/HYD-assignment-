
# UtilityGuard: News & Location Index

An MVP dashboard that monitors utility-related events (power, water, logistics) using Gemini AI for real-time ingestion, location extraction, and categorization.

## 🚀 Quick Start (Local)

1. **Clone the repo**
2. **Set your API Key**: Create a `.env` file or export your key:
   ```bash
   export API_KEY=your_gemini_api_key_here
   ```
3. **Install & Run**:
   ```bash
   npm install
   npm run dev
   ```

## 🐳 Docker Deployment

To run the entire stack (Frontend + Ingestion Logic) in a container:
```bash
docker-compose up --build
```

## 🛠 Approach
- **Ingestion**: Uses `gemini-3-flash-preview` with **Google Search Grounding** to fetch current utility news.
- **Extraction**: Gemini parses raw news text into structured JSON (City, State, Category, Summary).
- **Classification**: A Zero-Shot prompting method categorizes events into Power, Water, or Logistics.

## 📋 Example Events
- *Success*: Correctly identified "Water supply disruption in Bengaluru due to pipe burst in Indiranagar."
- *Failure*: Occasional confusion between "logistics delay" and "infrastructure failure" when a bridge collapse blocks a highway.
