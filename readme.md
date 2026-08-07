# 🌾 KrishiSaathi — AI-Powered Farming Assistant

> **Empowering farmers with accessible, multilingual, voice-enabled and AI-assisted agricultural support.**

KrishiSaathi is an AI-powered agricultural assistance platform designed to help farmers access important farming information, crop guidance, weather updates, government schemes, market information, and agricultural resources through a simple and multilingual interface.

The platform focuses on making technology more accessible to farmers, especially those who may face language, literacy, or technical barriers.

🔗 **Live Demo:** https://krishisaathi-omega.vercel.app/

🔗 **GitHub Repository:** https://github.com/supriya0415/KrishiSaathi

---

## 🌱 Problem Statement

Farmers often face difficulties in accessing timely and reliable agricultural information because of:

* Limited access to agricultural experts
* Language barriers
* Lack of awareness about government schemes
* Difficulty identifying crop and plant-related problems
* Unpredictable weather conditions
* Limited access to market information
* Complex digital interfaces
* Dependence on text-based applications

KrishiSaathi addresses these challenges by bringing multiple agricultural resources together into one easy-to-use platform with **AI, voice interaction, multilingual support, weather information, and crop assistance**.

---

## 🎯 Objectives

The main objectives of KrishiSaathi are to:

* Provide farmers with an easy-to-use digital agricultural assistant.
* Reduce language barriers through multilingual support.
* Provide AI-assisted answers to farming-related questions.
* Enable voice-based interaction for easier accessibility.
* Provide weather information for agricultural planning.
* Help farmers identify plant and crop-related issues through images.
* Provide information about government agricultural schemes.
* Provide access to agricultural market information.
* Make useful farming resources available from a single platform.

---

## ✨ Key Features

### 🤖 AI Agricultural Assistant

Farmers can interact with the AI assistant and ask questions related to:

* Crop health
* Farming practices
* Government schemes
* Agricultural problems
* General farming guidance

The platform integrates **Sarvam AI** to provide AI-powered and Indian-language-friendly interactions.

---

### 🗣️ Voice-Based Interaction

KrishiSaathi supports voice interaction so users can communicate without relying completely on keyboard-based input.

The application uses browser speech-recognition capabilities to convert spoken input into text.

This makes the platform more accessible for users who are more comfortable speaking than typing.

---

### 🌐 Multilingual Support

The platform is designed to support farmers across different linguistic backgrounds.

Supported language options include:

* Hindi
* English
* Bengali
* Gujarati
* Punjabi
* Kannada
* Malayalam
* Marathi
* Odia

This helps reduce the language barrier between farmers and digital agricultural services.

---

### 🌦️ Weather Information

KrishiSaathi integrates weather data to help farmers monitor environmental conditions.

Weather information can assist farmers with decisions related to:

* Irrigation
* Crop planning
* Harvesting
* Weather-sensitive farming activities
* General agricultural planning

Weather data is obtained through the **OpenWeather API**.

---

### 🌿 Plant & Crop Analysis

Users can upload a plant or crop image for analysis.

The platform integrates **Plant.ID / Kindwise services** to support image-based plant identification and agricultural analysis.

This feature can help farmers obtain preliminary information about possible plant-related problems.

> **Note:** AI/API-based crop analysis should be treated as assistance and not as a replacement for professional agricultural advice.

---

### 🏛️ Government Schemes

KrishiSaathi provides information and assistance related to agricultural government schemes.

Examples include:

* PM-KISAN
* PMFBY
* Kisan Credit Card (KCC)
* Soil Health Card
* eNAM
* Other farmer welfare initiatives

The AI assistant can also help users understand scheme-related information in a simpler way.

---

### 💰 Market Information

The platform provides access to agricultural market information and price-related resources.

Farmers can use these resources to better understand:

* Crop prices
* Market trends
* Agricultural commodities
* Mandi-related information

The application also provides access to **AGMARKNET** resources.

---

### 📚 Farming Resources

KrishiSaathi brings useful agricultural information together so farmers can explore topics such as:

* Crop management
* Farming practices
* Crop health
* Weather
* Government schemes
* Agricultural resources

---

### 📱 Progressive Web App

KrishiSaathi is built with PWA capabilities, allowing the web application to provide an app-like experience on supported devices.

This makes the platform more suitable for mobile-first agricultural use cases.

---

## 🛠️ Technology Stack

### Frontend

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **Framer Motion**
* **Lucide React**
* **React Markdown**

### State Management

* **Zustand**

### Database

* **PostgreSQL**
* **Neon / Vercel Postgres compatible setup**

### ORM

* **Drizzle ORM**
* **Drizzle Kit**

### AI & APIs

* **Sarvam AI** — AI chat and Indian-language capabilities
* **Plant.ID / Kindwise** — plant and crop image analysis
* **OpenWeather API** — weather information
* **Web Speech API / React Speech Recognition** — voice input

### Deployment

* **Vercel**

The current repository uses Next.js scripts for development/build/start and includes Drizzle database commands.

---

## 🏗️ Architecture

```text
                    ┌─────────────────────┐
                    │      Farmer/User    │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   KrishiSaathi Web   │
                    │ Next.js + React + TS │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
        ┌──────────┐     ┌──────────┐     ┌────────────┐
        │ Sarvam AI│     │ OpenWeather│    │ Plant.ID   │
        │          │     │    API     │    │ / Kindwise │
        └──────────┘     └──────────┘     └────────────┘
              │                │                │
              └────────────────┼────────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ PostgreSQL Database │
                    │   Drizzle ORM       │
                    └─────────────────────┘
```

---

## 📂 Project Structure

```text
KrishiSaathi/
│
├── app/                    # Next.js App Router pages & routes
│
├── components/             # Reusable UI components
│
├── drizzle/                # Database schema & migrations
│
├── hooks/                  # Custom React hooks
│
├── lib/                    # Utility functions & integrations
│
├── public/                 # Static assets
│
├── store/                  # Zustand state management
│
├── backup/                 # Project backup/resources
│
├── imagestobeused/         # Project images/assets
│
├── actions/                # Application actions
│
├── next.config.ts          # Next.js configuration
├── drizzle.config.ts       # Drizzle configuration
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript configuration
├── ENV_SETUP_GUIDE.md      # Environment setup instructions
└── README.md
```

The repository currently follows this structure, including `app`, `components`, `drizzle`, `hooks`, `lib`, `public`, `store`, and configuration files.

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/supriya0415/KrishiSaathi.git
```

### 2. Navigate to the Project

```bash
cd KrishiSaathi
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

Example:

```env
# Database
DATABASE_URL="your_database_connection_string"

# OpenWeather
OPENWEATHER_API_KEY="your_openweather_api_key"

# Sarvam AI
SARVAM_API_KEY="your_sarvam_api_key"

# Plant.ID
PLANTID_API_KEY="your_plantid_api_key"
```

Depending on the database provider, the project configuration can use variables such as `NEON_DATABASE_CONNECTION_STRING_POOLER`, `DATABASE_URL`, `POSTGRES_URL`, or `POSTGRES_URL_NON_POOLING`.

For the complete environment-variable setup, refer to:

`ENV_SETUP_GUIDE.md`

The repository's environment guide identifies OpenWeather, PostgreSQL, Sarvam AI, and Plant.ID as the main external services used by the application.

---

## 🚀 Run the Project

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🗄️ Database Commands

Push the current Drizzle schema to the database:

```bash
npm run db:push
```

Open Drizzle Studio:

```bash
npm run db:studio
```

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## 🔐 Environment Variables

| Variable                                 | Purpose                          |
| ---------------------------------------- | -------------------------------- |
| `DATABASE_URL`                           | PostgreSQL database connection   |
| `NEON_DATABASE_CONNECTION_STRING_POOLER` | Neon pooled database connection  |
| `POSTGRES_URL`                           | PostgreSQL connection            |
| `POSTGRES_URL_NON_POOLING`               | Non-pooled PostgreSQL connection |
| `OPENWEATHER_API_KEY`                    | Weather data                     |
| `SARVAM_API_KEY`                         | AI and multilingual services     |
| `PLANTID_API_KEY`                        | Plant image analysis             |

> **Important:** Never commit `.env.local` or expose API keys in the repository.

---

## 🔄 How KrishiSaathi Works

### Step 1 — User Interaction

The farmer opens KrishiSaathi and selects the required feature.

### Step 2 — Language Selection

The user can select a preferred language for interacting with the platform.

### Step 3 — Ask a Question

The farmer can type or use voice input to ask an agricultural question.

### Step 4 — AI Processing

The request is processed through the appropriate AI/API service.

### Step 5 — Additional Information

Depending on the feature, KrishiSaathi can retrieve:

* Weather information
* Plant analysis
* Government scheme information
* Agricultural resources
* Market information

### Step 6 — Response

The information is presented through a simple and accessible interface.

---

## 🎨 UI & User Experience

KrishiSaathi follows a mobile-friendly and farmer-focused design approach.

The interface focuses on:

* Simple navigation
* Clear visual hierarchy
* Large interactive elements
* Multilingual accessibility
* Voice interaction
* Responsive design
* Easy access to important agricultural resources

---

## 🔒 Security Considerations

The project follows basic security practices such as:

* API keys stored through environment variables
* Sensitive credentials excluded from source code
* Server-side handling of API integrations where appropriate
* Database credentials kept outside the repository

Before production deployment, additional security measures such as rate limiting, stronger validation, authentication/authorization, API monitoring, and abuse protection should be considered.

---

## 🚧 Future Enhancements

Future versions of KrishiSaathi can include:

* 📡 Offline-first functionality
* 📱 Dedicated Android application
* 🌾 More advanced crop-health assistance
* 🛰️ Satellite-based crop monitoring
* 📊 Personalized farm analytics
* 💹 Real-time mandi price comparison
* 🌧️ Improved location-based weather alerts
* 🗣️ More Indian languages and regional dialects
* 🔔 Personalized farming notifications
* 📈 Crop yield prediction

---

## 🌍 Impact

KrishiSaathi aims to contribute toward making agricultural technology more **accessible, inclusive, and practical**.

By combining AI, voice interaction, multilingual support, weather information, crop assistance, and government-scheme resources in one platform, the project attempts to reduce the digital and information gap faced by farmers.

---

## 📸 Screenshots

Add screenshots of the major pages here:

```text
Home Page
AI Assistant
Crop Doctor
Weather Dashboard
Government Schemes
Market Prices
Language Selection
Voice Assistant
```

## 🤝 Contributing

Contributions are welcome!

### Fork the repository

```bash
git fork https://github.com/supriya0415/KrishiSaathi
```

### Create a new branch

```bash
git checkout -b feature/your-feature
```

### Make your changes

```bash
git add .
git commit -m "Add new feature"
```

### Push your changes

```bash
git push origin feature/your-feature
```

Then open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for more information.

---

## 👩‍💻 Author

### Supriya Yadav

**B.Tech Computer Science & Engineering**

University of Lucknow

* GitHub: https://github.com/supriya0415
* Project: https://github.com/supriya0415/KrishiSaathi

---

## ⭐ Support

If you find KrishiSaathi useful or interesting, consider giving the repository a ⭐ on GitHub.

**KrishiSaathi — Technology for Farmers, Information for Every Field. 🌾**
