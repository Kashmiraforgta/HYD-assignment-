
# Assignment 2: Technical Report

## 1. Inference Logic
- **Location Detection**: We use Gemini's Named Entity Recognition (NER) capabilities. By providing the model with a region context (e.g., "India"), it maps local neighborhood mentions to the nearest major city and state.
- **Categorization**: Events are classified using a schema-based prompt. The model is instructed to choose the most relevant tag from a predefined enum: `power_outage`, `water_issue`, `logistics_delay`, or `infrastructure_failure`.

## 2. Success and Failure Examples
- **Success**: "Massive power outage in Mumbai's western suburbs due to grid failure" -> Extracted: {City: Mumbai, Category: power_outage}.
- **Failure**: A report about "Political protests blocking roads" might be categorized as `logistics_delay` even if the primary intent was news, not utility monitoring.

## 3. Production Robustness
To scale this for production:
1. **Vector Database**: Migrate the in-memory state to a Postgres DB with `pgvector` or Pinecone to handle thousands of historical events.
2. **Cron Jobs**: Implement a real-world ETL pipeline (e.g., using Airflow or Github Actions) to trigger the Gemini ingestion script every 30 minutes.
3. **Geocoding API**: Supplement Gemini's coordinate estimation with the Google Maps Geocoding API for 100% accuracy in mapping.
